import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

import { getDb, hasDbConfig } from "@/lib/db";
import {
  createAdminSession,
  getAdminCookieName,
  getAdminCookieOptions,
} from "@/lib/admin-auth";

const MAX_ATTEMPTS = 5;
const MAX_BODY_BYTES = 4096;

function safeCompare(value: string, expected: string): boolean {
  const valueBuffer = Buffer.from(value);
  const expectedBuffer = Buffer.from(expected);

  if (valueBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(valueBuffer, expectedBuffer);
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  return (
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function getIpHash(ip: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("Admin session secret is missing.");
  }

  return createHash("sha256").update(`${secret}:${ip}`).digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    // Reject requests from another origin.
    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;

    if (!origin || origin !== requestOrigin) {
      return NextResponse.json(
        { message: "Invalid request." },
        { status: 403 },
      );
    }

    const contentType = request.headers.get("content-type");

    if (!contentType?.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { message: "Invalid request format." },
        { status: 415 },
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);

    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { message: "Request is too large." },
        { status: 413 },
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { message: "Request is too large." },
        { status: 413 },
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 400 },
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      !("email" in body) ||
      !("password" in body) ||
      typeof body.email !== "string" ||
      typeof body.password !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 400 },
      );
    }

    const email = body.email.trim().toLowerCase();
    const password = body.password;

    if (
      email.length > 254 ||
      password.length === 0 ||
      password.length > 1024
    ) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 400 },
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      throw new Error("Admin credentials are not configured.");
    }

    if (!hasDbConfig()) {
      return NextResponse.json(
        { message: "Authentication is temporarily unavailable." },
        { status: 503 },
      );
    }

    const db = getDb();

    // Apply IP-based rate limiting.
    const ipHash = getIpHash(getClientIp(request));

    await db.execute(
      `INSERT INTO admin_login_rate_limits
        (ip_hash, window_started_at, attempt_count)
       VALUES (?, NOW(), 1)
       ON DUPLICATE KEY UPDATE
         attempt_count = IF(
           window_started_at < DATE_SUB(NOW(), INTERVAL 15 MINUTE),
           1,
           attempt_count + 1
         ),
         window_started_at = IF(
           window_started_at < DATE_SUB(NOW(), INTERVAL 15 MINUTE),
           NOW(),
           window_started_at
         )`,
      [ipHash],
    );

    const [rows] = await db.execute(
      `SELECT attempt_count
       FROM admin_login_rate_limits
       WHERE ip_hash = ?`,
      [ipHash],
    );

    const attempts = (rows as { attempt_count: number }[])[0]
      ?.attempt_count ?? 0;

    if (attempts > MAX_ATTEMPTS) {
      return NextResponse.json(
        { message: "Too many login attempts. Try again in 15 minutes." },
        {
          status: 429,
          headers: { "Retry-After": "900" },
        },
      );
    }

    const validEmail = safeCompare(email, adminEmail);
    const validPassword = safeCompare(password, adminPassword);

    if (!validEmail || !validPassword) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 },
      );
    }

    // Create the authenticated session.
    const token = await createAdminSession();

    // Clear the failed-attempt counter after successful login.
    await db.execute(
      `DELETE FROM admin_login_rate_limits WHERE ip_hash = ?`,
      [ipHash],
    );

    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
    });

    response.cookies.set(
      getAdminCookieName(),
      token,
      getAdminCookieOptions(),
    );

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { message: "Unable to process login. Please try again." },
      { status: 500 },
    );
  }
}
