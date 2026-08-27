import { NextResponse } from "next/server";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

type LeadBody = {
  phone?: string;
  district?: string;
  bill?: number;
  kw?: number;
  roofSqft?: number;
  source?: string;
};

export async function POST(request: Request) {
  let body: LeadBody = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const lead = {
    timestamp: new Date().toISOString(),
    phone: String(body.phone ?? "").slice(0, 20),
    district: String(body.district ?? "").slice(0, 80),
    bill: Number(body.bill) || 0,
    kw: Number(body.kw) || 0,
    roofSqft: Number(body.roofSqft) || 0,
    source: String(body.source ?? "calculator").slice(0, 40),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch {
      // Webhook failure must not block the WhatsApp handoff.
    }
  }

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.json"), `${JSON.stringify(lead)}\n`);
  } catch {
    // Serverless filesystems may be read-only; lead is still returned.
  }

  return NextResponse.json({ ok: true });
}
