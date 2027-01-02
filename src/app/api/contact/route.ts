import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getDb, hasDbConfig } from "@/lib/db";
import { leadSchema } from "@/lib/validations/lead";

const contactApiSchema = leadSchema.extend({
  utm_source: z.string().max(255).optional().default(""),
  utm_medium: z.string().max(255).optional().default(""),
  utm_campaign: z.string().max(255).optional().default(""),
  utm_content: z.string().max(255).optional().default(""),
  utm_term: z.string().max(255).optional().default(""),

  landing_page: z.string().max(2048).optional().default(""),
  referrer: z.string().max(2048).optional().default(""),

  fbp: z.string().max(255).optional().default(""),
  fbc: z.string().max(255).optional().default(""),
});

function nullable(value?: string) {
  return value?.trim() || null;
}

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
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

    const data = validation.data;
    const db = getDb();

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
