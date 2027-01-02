import { NextRequest, NextResponse } from "next/server";

import { getDb } from "@/lib/db";
import { verifyAdminSession, getAdminCookieName } from "@/lib/admin-auth";

const PAGE_SIZE = 20;

const ALLOWED_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "lost",
] as const;

export async function GET(request: NextRequest) {
  try {
    // Verify admin session.
    const token = request.cookies.get(getAdminCookieName())?.value;

    if (!token || !(await verifyAdminSession(token))) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 },
      );
    }

    const { searchParams } = new URL(request.url);

    const pageValue = Number(searchParams.get("page") || 1);
    const search = (searchParams.get("search") || "").trim();
    const status = (searchParams.get("status") || "").trim().toLowerCase();

    if (
      !Number.isInteger(pageValue) ||
      pageValue < 1 ||
      pageValue > 10000
    ) {
      return NextResponse.json(
        { message: "Invalid page number." },
        { status: 400 },
      );
    }

    if (search.length > 100) {
      return NextResponse.json(
        { message: "Search query is too long." },
        { status: 400 },
      );
    }

    if (status && !ALLOWED_STATUSES.includes(status as typeof ALLOWED_STATUSES[number])) {
      return NextResponse.json(
        { message: "Invalid lead status." },
        { status: 400 },
      );
    }

    const db = getDb();
    const conditions: string[] = ["deleted_at IS NULL"];
    const values: (string | number)[] = [];

    const [statsRows] = await db.execute(
    `SELECT
        COUNT(*) AS total,
        SUM(status = 'new') AS new,
        SUM(status = 'contacted') AS contacted,
        SUM(status = 'qualified') AS qualified,
        SUM(status = 'converted') AS converted,
        SUM(status = 'lost') AS lost
    FROM leads
    WHERE deleted_at IS NULL`,
    );

    const rawStats = (statsRows as Record<string, number | string>[])[0];

    const stats = {
    total: Number(rawStats.total || 0),
    new: Number(rawStats.new || 0),
    contacted: Number(rawStats.contacted || 0),
    qualified: Number(rawStats.qualified || 0),
    converted: Number(rawStats.converted || 0),
    lost: Number(rawStats.lost || 0),
    };

    if (search) {
      conditions.push(
        "(full_name LIKE ? OR email LIKE ? OR phone LIKE ?)",
      );

      const searchValue = `%${search}%`;
      values.push(searchValue, searchValue, searchValue);
    }

    if (status) {
      conditions.push("status = ?");
      values.push(status);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const [countRows] = await db.execute(
      `SELECT COUNT(*) AS total FROM leads ${whereClause}`,
      values,
    );

    const total = Number(
      (countRows as { total: number }[])[0]?.total || 0,
    );

    const totalPages = Math.ceil(total / PAGE_SIZE);
    const page = Math.min(pageValue, Math.max(totalPages, 1));
    const offset = (page - 1) * PAGE_SIZE;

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
        utm_source,
        utm_medium,
        utm_campaign,
        created_at
       FROM leads
       ${whereClause}
       ORDER BY created_at DESC, id DESC
       LIMIT ? OFFSET ?`,
      [...values, PAGE_SIZE, offset],
    );

    return NextResponse.json(
    {
        success: true,
        data: leadRows,
        stats,
        pagination: {
            page,
            pageSize: PAGE_SIZE,
            total,
            totalPages,
        },
    },
    {
        headers: {
        "Cache-Control": "private, no-store, max-age=0",
        },
    },
    );
  } catch (error) {
    console.error("Admin leads API error:", error);

    return NextResponse.json(
      { message: "Unable to retrieve leads." },
      { status: 500 },
    );
  }
}