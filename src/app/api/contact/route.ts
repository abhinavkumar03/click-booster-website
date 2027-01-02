import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { z } from "zod";

import { getDb, hasDbConfig } from "@/lib/db";
import { leadSchema } from "@/lib/validations/lead";
import { sendLeadEmails } from "@/lib/email";

const MAX_REQUEST_SIZE = 16 * 1024;
const RATE_LIMIT = 5;

const contactApiSchema = leadSchema.extend({
  utm_source: z.string().trim().max(255).optional().default(""),
  utm_medium: z.string().trim().max(255).optional().default(""),
  utm_campaign: z.string().trim().max(255).optional().default(""),
  utm_content: z.string().trim().max(255).optional().default(""),
  utm_term: z.string().trim().max(255).optional().default(""),

  landing_page: z.string().trim().max(2048).optional().default(""),
  referrer: z.string().trim().max(2048).optional().default(""),

  fbp: z.string().trim().max(255).optional().default(""),
  fbc: z.string().trim().max(255).optional().default(""),
});

function nullable(value?: string) {
  return value?.trim() || null;
}

function getClientIdentifier(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  const ip = forwardedFor?.split(",")[0]?.trim() || realIp?.trim();

  if (!ip) {
    return null;
  }

  const secret = process.env.RATE_LIMIT_SECRET;

  if (!secret) {
    throw new Error("RATE_LIMIT_SECRET is not configured.");
  }

  return createHash("sha256").update(`${secret}:${ip}`).digest("hex");
}

async function checkRateLimit(
  db: ReturnType<typeof getDb>,
  ipHash: string
) {
  await db.execute(
    `INSERT INTO lead_rate_limits (
      ip_hash,
      window_started_at,
      request_count
    )
    VALUES (?, NOW(), 1)
    ON DUPLICATE KEY UPDATE
      request_count = IF(
        window_started_at < DATE_SUB(NOW(), INTERVAL 15 MINUTE),
        1,
        request_count + 1
      ),
      window_started_at = IF(
        window_started_at < DATE_SUB(NOW(), INTERVAL 15 MINUTE),
        NOW(),
        window_started_at
      )`,
    [ipHash]
  );

  const [rows] = await db.execute(
    `SELECT request_count
     FROM lead_rate_limits
     WHERE ip_hash = ?`,
    [ipHash]
  );

  const result = rows as Array<{ request_count: number }>;

  return result[0]?.request_count ?? 0;
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";

    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request format.",
        },
        { status: 415 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);

    if (contentLength > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Request is too large.",
        },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Request is too large.",
        },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON request.",
        },
        { status: 400 }
      );
    }

    const validation = contactApiSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your details and try again.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (!hasDbConfig()) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Enquiry submissions are temporarily unavailable. Please try again later.",
        },
        { status: 503 }
      );
    }

    const ipHash = getClientIdentifier(request);

    if (!ipHash) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to process your request right now.",
        },
        { status: 503 }
      );
    }

    const db = getDb();
    const requestCount = await checkRateLimit(db, ipHash);

    if (requestCount > RATE_LIMIT) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many enquiries from your connection. Please try again after 15 minutes.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": "900",
          },
        }
      );
    }

    const data = validation.data;

    await db.execute(
      `INSERT INTO leads (
        full_name,
        email,
        phone,
        service,
        budget,
        message,
        consent,
        consent_at,
        utm_source,
        utm_medium,
        utm_campaign,
        utm_content,
        utm_term,
        landing_page,
        referrer,
        fbp,
        fbc
      ) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.email.toLowerCase(),
        data.phone,
        data.service,
        nullable(data.budget),
        data.message,
        data.consent ? 1 : 0,
        nullable(data.utm_source),
        nullable(data.utm_medium),
        nullable(data.utm_campaign),
        nullable(data.utm_content),
        nullable(data.utm_term),
        nullable(data.landing_page),
        nullable(data.referrer),
        nullable(data.fbp),
        nullable(data.fbc),
      ]
    );

    const emailResults = await sendLeadEmails({
    name: data.name,
    email: data.email,
    phone: data.phone,
    service: data.service,
    budget: data.budget,
    message: data.message,
    }).catch((error) => {
    console.error("Lead email delivery failed:", error);

    return {
        adminSent: false,
        customerSent: false,
    };
    });

    console.info("Lead email delivery status:", emailResults);

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to submit your enquiry right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
