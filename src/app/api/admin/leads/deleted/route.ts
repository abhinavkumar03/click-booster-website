import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getDb } from "@/lib/db";
import {
  getAdminCookieName,
  verifyAdminSession,
} from "@/lib/admin-auth";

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

    const page = Math.max(
      1,
      Number.parseInt(searchParams.get("page") || "1", 10) || 1
    );

    const search = (searchParams.get("search") || "").trim();

    if (search.length > 100) {
      return NextResponse.json(
        { error: "Search query is too long." },
        { status: 400 }
      );
    }

    const limit = 20;
    const offset = (page - 1) * limit;

    const db = getDb();

    const conditions = ["deleted_at IS NOT NULL"];
    const values: (string | number)[] = [];

    if (search) {
      conditions.push(
        "(full_name LIKE ? OR email LIKE ? OR phone LIKE ?)"
      );

      const searchValue = `%${search}%`;
      values.push(searchValue, searchValue, searchValue);
    }

    const whereClause = conditions.join(" AND ");

    const [countRows] = await db.execute(
      `SELECT COUNT(*) AS total
       FROM leads
       WHERE ${whereClause}`,
      values
    );

    const total =
      Number((countRows as Array<{ total: number }>)[0]?.total || 0);

    const [leadRows] = await db.execute(
      `SELECT
        id,
        full_name,
        email,
        phone,
        service,
        budget,
        message,
        status,
        deleted_at,
        created_at
       FROM leads
       WHERE ${whereClause}
       ORDER BY deleted_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return NextResponse.json(
      {
        success: true,
        data: leadRows,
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
    console.error("Deleted leads API error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve deleted leads." },
      { status: 500 }
    );
  }
}