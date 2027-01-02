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

const MAX_EXPORT_ROWS = 10000;

function escapeCsv(value: unknown): string {
  let text = value == null ? "" : String(value);

  // Prevent spreadsheet formula injection.
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(getAdminCookieName())?.value;

    if (!token || !(await verifyAdminSession(token))) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 },
      );
    }

    const { searchParams } = new URL(request.url);

    const search = (searchParams.get("search") || "").trim();
    const status = (searchParams.get("status") || "").trim().toLowerCase();

    if (search.length > 100) {
      return NextResponse.json(
        { message: "Search query is too long." },
        { status: 400 },
      );
    }

    if (
      status &&
      !ALLOWED_STATUSES.includes(
        status as (typeof ALLOWED_STATUSES)[number],
      )
    ) {
      return NextResponse.json(
        { message: "Invalid lead status." },
        { status: 400 },
      );
    }

    const conditions: string[] = ["deleted_at IS NULL"];
    const values: string[] = [];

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

    const whereClause = `WHERE ${conditions.join(" AND ")}`;

    const db = getDb();

    const [rows] = await db.execute(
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
       LIMIT ?`,
      [...values, MAX_EXPORT_ROWS],
    );

    const leads = rows as Record<string, unknown>[];

    const headers = [
      "Lead ID",
      "Name",
      "Email",
      "Phone",
      "Service",
      "Budget",
      "Message",
      "Status",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
      "Created At",
    ];

    const csvRows = [
      headers.map(escapeCsv).join(","),
      ...leads.map((lead) =>
        [
          lead.id,
          lead.full_name,
          lead.email,
          lead.phone,
          lead.service,
          lead.budget,
          lead.message,
          lead.status,
          lead.utm_source,
          lead.utm_medium,
          lead.utm_campaign,
          lead.created_at,
        ]
          .map(escapeCsv)
          .join(","),
      ),
    ];

    const csv = "\uFEFF" + csvRows.join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="click-booster-leads.csv"',
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Export leads error:", error);

    return NextResponse.json(
      { message: "Unable to export leads." },
      { status: 500 },
    );
  }
}