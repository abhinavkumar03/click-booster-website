import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin session.
    const cookieStore = await cookies();
    const token = cookieStore.get(getAdminCookieName())?.value;

    if (!token || !(await verifyAdminSession(token))) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    // Validate lead ID.
    const { id } = await context.params;

    if (!/^[1-9]\d{0,19}$/.test(id)) {
      return NextResponse.json(
        { error: "Invalid lead ID." },
        { status: 400 }
      );
    }

    const db = getDb();

    // Confirm the lead exists.
    // const [leadRows] = await db.execute(
    //   `SELECT id FROM leads WHERE id = ? LIMIT 1`,
    //   [id]
    // );

    // if ((leadRows as Array<{ id: number }>).length === 0) {
    //   return NextResponse.json(
    //     { error: "Lead not found." },
    //     { status: 404 }
    //   );
    // }

    // Retrieve the latest 100 activity records.
    const [activityRows] = await db.execute(
      `SELECT
        id,
        action,
        previous_status,
        new_status,
        performed_by,
        created_at
       FROM lead_audit_logs
       WHERE lead_id = ?
       ORDER BY created_at DESC, id DESC
       LIMIT 100`,
      [id]
    );

    return NextResponse.json(
      {
        success: true,
        data: activityRows,
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Lead activity API error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve lead activity." },
      { status: 500 }
    );
  }
}