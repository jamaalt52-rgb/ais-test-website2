import { NextRequest, NextResponse } from "next/server";
import { writeFile, readFile, mkdir } from "fs/promises";
import path from "path";

interface QuoteSubmission {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  details: string;
  serviceType: string;
  propertySize: string;
  estimatedQuote: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, date, details, serviceType, propertySize, estimatedQuote } = body;

    if (!name || !phone || !email) {
      return NextResponse.json({ error: "Name, phone, and email are required." }, { status: 400 });
    }

    const submission: QuoteSubmission = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
      date: date || "",
      details: details || "",
      serviceType,
      propertySize,
      estimatedQuote,
    };

    console.log("[TANDIA Quote Request]", JSON.stringify(submission, null, 2));

    // Persist to a local JSON log
    const dataDir = path.join(process.cwd(), "data");
    const logFile = path.join(dataDir, "quote-submissions.json");

    await mkdir(dataDir, { recursive: true });

    let existing: QuoteSubmission[] = [];
    try {
      const raw = await readFile(logFile, "utf-8");
      existing = JSON.parse(raw);
    } catch {
      // File doesn't exist yet — start fresh
    }

    existing.push(submission);
    await writeFile(logFile, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json({ success: true, id: submission.id });
  } catch (err) {
    console.error("[TANDIA Quote Error]", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
