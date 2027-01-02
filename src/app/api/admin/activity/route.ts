import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

const allowedActions = [
  "status_changed",
  "soft_deleted",
  "restored",
  "permanently_deleted",
];

export async function GET(request: NextRequest) {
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

    const { searchParams } = new URL(request.url);

    const rawPage = Number.parseInt(
      searchParams.get("page") || "1",
      10
    );

    const page = Number.isSafeInteger(rawPage)
      ? Math.min(Math.max(rawPage, 1), 1000000)
      : 1;

    const search = (searchParams.get("search") || "").trim();
    const action = searchParams.get("action") || "";

    if (search.length > 100) {
      return NextResponse.json(
        { error: "Search query is too long." },
        { status: 400 }
      );
    }

    if (action && !allowedActions.includes(action)) {
      return NextResponse.json(
        { error: "Invalid activity filter." },
        { status: 400 }
      );
    }

    const limit = 30;
    const offset = (page - 1) * limit;

    const conditions: string[] = [];
    const values: string[] = [];

    if (action) {
      conditions.push("a.action = ?");
      values.push(action);
    }

    if (search) {
      conditions.push(
        `(
          CAST(a.lead_id AS CHAR) LIKE ?
          OR l.full_name LIKE ?
          OR l.email LIKE ?
          OR l.phone LIKE ?
          OR a.performed_by LIKE ?
        )`
      );

      const searchValue = `%${search}%`;

      values.push(
        searchValue,
        searchValue,
        searchValue,
        searchValue,
        searchValue
      );
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const db = getDb();

    const [countRows] = await db.execute(
      `SELECT COUNT(*) AS total
       FROM lead_audit_logs a
       LEFT JOIN leads l ON l.id = a.lead_id
       ${whereClause}`,
      values
    );

    const total = Number(
      (countRows as Array<{ total: number }>)[0]?.total || 0
    );

    const [activityRows] = await db.execute(
      `SELECT
        a.id,
        a.lead_id,
        a.action,
        a.previous_status,
        a.new_status,
        a.performed_by,
        a.created_at,
        l.full_name,
        l.email,
        l.phone
       FROM lead_audit_logs a
       LEFT JOIN leads l ON l.id = a.lead_id
       ${whereClause}
       ORDER BY a.created_at DESC, a.id DESC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return NextResponse.json(
      {
        success: true,
        data: activityRows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Admin activity API error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve activity history." },
      { status: 500 }
    );
  }
}