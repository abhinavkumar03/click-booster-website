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
      `UPDATE leads SET status = ? WHERE id = ?`,
      [body.status, id],
    );

    const affectedRows = (
      result as { affectedRows: number }
    ).affectedRows;

    if (affectedRows === 0) {
      const [rows] = await db.execute(
        `SELECT id FROM leads WHERE id = ? LIMIT 1`,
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