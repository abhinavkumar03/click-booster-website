import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function DELETE(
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

    // Only previously soft-deleted leads can be permanently deleted.
    const [rows] = await connection.execute(
      `SELECT id, status
       FROM leads
       WHERE id = ? AND deleted_at IS NOT NULL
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
        {
          error: "Deleted lead not found. Only soft-deleted leads can be permanently deleted.",
        },
        { status: 404 }
      );
    }

    const previousStatus = leads[0].status;

    // Preserve the final audit event before removing the lead.
    await connection.execute(
      `INSERT INTO lead_audit_logs
       (lead_id, action, previous_status, new_status, performed_by)
       VALUES (?, ?, ?, ?, ?)`,
      [
        id,
        "permanently_deleted",
        previousStatus,
        null,
        performedBy,
      ]
    );

    await connection.execute(
      `DELETE FROM leads
       WHERE id = ? AND deleted_at IS NOT NULL`,
      [id]
    );

    await connection.commit();

    return NextResponse.json({
      success: true,
      message: "Lead permanently deleted.",
      id,
    });
  } catch (error) {
    await connection.rollback();

    console.error("Permanent lead deletion error:", error);

    return NextResponse.json(
      { error: "Unable to permanently delete lead." },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}