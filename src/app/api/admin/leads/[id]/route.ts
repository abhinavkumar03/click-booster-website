import { NextRequest, NextResponse } from "next/server";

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
  context: RouteContext,
) {
  try {
    // Verify admin session.
    const token = request.cookies.get(getAdminCookieName())?.value;

    if (!token || !(await verifyAdminSession(token))) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 },
      );
    }

    // Validate request origin.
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

    const contentType = request.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      return NextResponse.json(
        { message: "Invalid request format." },
        { status: 415 },
      );
    }

    const body: unknown = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      !("status" in body) ||
      typeof body.status !== "string" ||
      !ALLOWED_STATUSES.includes(
        body.status as (typeof ALLOWED_STATUSES)[number],
      )
    ) {
      return NextResponse.json(
        { message: "Invalid lead status." },
        { status: 400 },
      );
    }

    const db = getDb();

    const [result] = await db.execute(
    `UPDATE leads
    SET status = ?
    WHERE id = ? AND deleted_at IS NULL`,
    [body.status, id],
    );

    const affectedRows = (
      result as { affectedRows: number }
    ).affectedRows;

    if (affectedRows === 0) {
      const [rows] = await db.execute(
      `SELECT id FROM leads
      WHERE id = ? AND deleted_at IS NULL
      LIMIT 1`,
      [id],
      );

      if ((rows as { id: number }[]).length === 0) {
        return NextResponse.json(
          { message: "Lead not found." },
          { status: 404 },
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lead status updated successfully.",
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error("Update lead status error:", error);

    return NextResponse.json(
      { message: "Unable to update lead status." },
      { status: 500 },
    );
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