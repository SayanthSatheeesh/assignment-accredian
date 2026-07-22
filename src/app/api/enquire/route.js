import { NextResponse } from "next/server";

// In-memory store for demo — in production, use a database
const submissions = [];

export async function POST(request) {
  try {
    const body = await request.json();

    // Basic validation
    const required = ["fullName", "email", "phone", "company", "domain", "deliveryMode"];
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Store submission
    const submission = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      ...body,
      submittedAt: new Date().toISOString(),
    };
    submissions.push(submission);

    console.log(`[Enquiry] New submission from ${body.fullName} (${body.company})`);

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully", id: submission.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    total: submissions.length,
    submissions,
  });
}
