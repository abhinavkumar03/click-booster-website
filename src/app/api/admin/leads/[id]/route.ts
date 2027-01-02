import { NextRequest, NextResponse } from "next/server";

import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

const ALLOWED_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "lost",
] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;

  if (!token || !(await verifyAdminSession(token))) {
    return NextResponse.json(
      { error: "Unauthorized." },
      { status: 401 }
    );
  }

  const origin = request.headers.get("origin");

  if (origin !== new URL(request.url).origin) {
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 }
    );
  }

  const { id } = await context.params;

  if (!/^[1-9]\d{0,19}$/.test(id)) {
    return NextResponse.json(
      { error: "Invalid lead ID." },
      { status: 400 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const allowedStatuses = [
    "new",
    "contacted",
    "qualified",
    "converted",
    "lost",
  ];

  if (
    typeof body !== "object" ||
    body === null ||
    !("status" in body) ||
    typeof body.status !== "string" ||
    !allowedStatuses.includes(body.status)
  ) {
    return NextResponse.json(
      { error: "Invalid lead status." },
      { status: 400 }
    );
  }

  const newStatus = body.status;
  const performedBy = process.env.ADMIN_EMAIL;

  if (!performedBy) {
    return NextResponse.json(
      { error: "Admin configuration error." },
      { status: 500 }
    );
  }

  const connection = await getDb().getConnection();

  try {
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT id, status
       FROM leads
       WHERE id = ? AND deleted_at IS NULL
       FOR UPDATE`,
      [id]
    );

    const leads = rows as Array<{
      id: number;
      status: string;
    }>;

    if (leads.length === 0) {
      await connection.rollback();

      return NextResponse.json(
        { error: "Lead not found." },
        { status: 404 }
      );
    }

    const previousStatus = leads[0].status;

    // Do not create an audit entry if the status hasn't changed.
    if (previousStatus === newStatus) {
      await connection.commit();

      return NextResponse.json({
        success: true,
        message: "Status is already up to date.",
      });
    }

    await connection.execute(
      `UPDATE leads
       SET status = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [newStatus, id]
    );

    await connection.execute(
      `INSERT INTO lead_audit_logs
       (lead_id, action, previous_status, new_status, performed_by)
       VALUES (?, ?, ?, ?, ?)`,
      [
        id,
        "status_changed",
        previousStatus,
        newStatus,
        performedBy,
      ]
    );

    await connection.commit();

    return NextResponse.json({
      success: true,
      message: "Lead status updated successfully.",
      previousStatus,
      newStatus,
    });
  } catch (error) {
    await connection.rollback();

    console.error("Lead status update error:", error);

    return NextResponse.json(
      { error: "Unable to update lead status." },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext,
) {
  let connection;

  try {
    const token = request.cookies.get(getAdminCookieName())?.value;

    if (!token || !(await verifyAdminSession(token))) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 },
      );
    }

    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;

    if (!origin || origin !== requestOrigin) {
      return NextResponse.json(
        { message: "Invalid request." },
        { status: 403 },
      );
    }

    const { id } = await context.params;

    if (!/^[1-9]\d{0,19}$/.test(id)) {
      return NextResponse.json(
        { message: "Invalid lead ID." },
        { status: 400 },
      );
    }

    connection = await getDb().getConnection();

    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT id, status
       FROM leads
       WHERE id = ? AND deleted_at IS NULL
       FOR UPDATE`,
      [id],
    );

    const lead = (rows as { id: number; status: string }[])[0];

    if (!lead) {
      await connection.rollback();

      return NextResponse.json(
        { message: "Lead not found." },
        { status: 404 },
      );
    }

    const performedBy = process.env.ADMIN_EMAIL;

    if (!performedBy) {
      throw new Error("Admin email is not configured.");
    }

    await connection.execute(
      `UPDATE leads
       SET deleted_at = CURRENT_TIMESTAMP
       WHERE id = ? AND deleted_at IS NULL`,
      [id],
    );

    await connection.execute(
      `INSERT INTO lead_audit_logs
        (lead_id, action, previous_status, performed_by)
       VALUES (?, ?, ?, ?)`,
      [id, "soft_deleted", lead.status, performedBy],
    );

    await connection.commit();

    return NextResponse.json(
      {
        success: true,
        message: "Lead deleted successfully.",
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    if (connection) {
      await connection.rollback().catch(() => undefined);
    }

    console.error("Delete lead error:", error);

    return NextResponse.json(
      { message: "Unable to delete lead." },
      { status: 500 },
    );
  } finally {
    connection?.release();
  }
}