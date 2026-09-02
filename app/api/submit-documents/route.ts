import { NextResponse } from "next/server";
import { BRAND, SITE_ORIGIN } from "@/lib/constants";
import {
  INSTALLATION_DOCS,
  MAX_TOTAL_UPLOAD_BYTES,
  formatUploadSize,
} from "@/lib/documents";

export const runtime = "nodejs";
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "application/pdf",
]);

const EXT_TO_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
  pdf: "application/pdf",
};

function resolveMime(filename: string, reportedType: string): string {
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const fromExt = EXT_TO_MIME[ext];
  if (
    reportedType &&
    reportedType !== "application/octet-stream" &&
    ALLOWED_TYPES.has(reportedType)
  ) {
    return reportedType;
  }
  return fromExt ?? reportedType ?? "application/octet-stream";
}

type ParsedFile = {
  field: string;
  label: string;
  buffer: Buffer;
  filename: string;
  mime: string;
};

function getSiteOrigin(request: Request): string {
  const origin = request.headers.get("origin");
  if (origin) return origin;
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).origin;
    } catch {
      /* ignore */
    }
  }
  return process.env.SITE_URL ?? SITE_ORIGIN;
}

function validateApplicant(fields: Record<string, string>, files: ParsedFile[]) {
  const name = fields.applicant_name;
  const mobile = fields.mobile?.replace(/\D/g, "").slice(-10);
  const email = fields.email;

  if (!name || name.length < 2) {
    throw new Error("Please enter your full name.");
  }
  if (!/^[6-9]\d{9}$/.test(mobile ?? "")) {
    throw new Error("Please enter a valid 10-digit mobile number.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? "")) {
    throw new Error("Please enter a valid email address.");
  }

  for (const doc of INSTALLATION_DOCS) {
    if ("optional" in doc && doc.optional) continue;
    const hit = files.find((file) => file.field === doc.key);
    if (!hit) throw new Error(`Please upload: ${doc.label}`);
  }

  return { name, mobile: mobile!, email };
}

async function sendViaFormSubmit(
  toEmail: string,
  applicant: { name: string; mobile: string; email: string },
  files: ParsedFile[],
  siteOrigin: string,
) {
  const docLines = files.map((file) => `${file.label}: ${file.filename}`).join("\n");
  const fd = new FormData();

  fd.append("_subject", `Lakshmi Swathi Documents — ${applicant.name} (+91 ${applicant.mobile})`);
  fd.append("_template", "table");
  fd.append("_captcha", "false");
  fd.append("name", applicant.name);
  fd.append("mobile", `+91 ${applicant.mobile}`);
  fd.append("client_email", applicant.email);
  fd.append(
    "message",
    [
      "New PM Surya Ghar document upload — Lakshmi Swathi Solar",
      "",
      `Name: ${applicant.name}`,
      `Mobile: +91 ${applicant.mobile}`,
      `Email: ${applicant.email}`,
      "",
      "Documents attached:",
      docLines,
    ].join("\n"),
  );

  for (const file of files) {
    fd.append(
      file.field,
      new Blob([new Uint8Array(file.buffer)], { type: file.mime }),
      file.filename,
    );
  }

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Origin: siteOrigin,
      Referer: `${siteOrigin}/`,
    },
    body: fd,
  });

  const json = (await res.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };
  const ok = json.success === true || json.success === "true";

  if (!res.ok || !ok) {
    throw new Error(
      json.message ??
        `Email delivery failed. Please call ${BRAND.phoneDisplay} or WhatsApp ${BRAND.whatsappDisplay}.`,
    );
  }
}

export async function POST(request: Request) {
  const toEmail = process.env.FORMSUBMIT_TO ?? BRAND.email;

  try {
    const formData = await request.formData();
    const fields: Record<string, string> = {};
    const files: ParsedFile[] = [];
    const docMap = Object.fromEntries(
      INSTALLATION_DOCS.map((doc) => [doc.key, doc.label]),
    );

    for (const [name, value] of Array.from(formData.entries())) {
      if (
        value &&
        typeof value === "object" &&
        "arrayBuffer" in value &&
        typeof value.arrayBuffer === "function" &&
        value.size > 0
      ) {
        const file = value as File;
        const buffer = Buffer.from(await file.arrayBuffer());

        const filename = file.name || `${name}.jpg`;
        const mime = resolveMime(filename, file.type || "application/octet-stream");
        if (!ALLOWED_TYPES.has(mime)) {
          throw new Error(
            `Unsupported file type for ${name}. Use JPG, PNG, WEBP, HEIC, or PDF.`,
          );
        }

        files.push({
          field: name,
          label: docMap[name] ?? name,
          buffer,
          filename,
          mime,
        });
        continue;
      }

      fields[name] = String(value ?? "").trim();
    }

    const totalBytes = files.reduce((sum, file) => sum + file.buffer.length, 0);
    if (totalBytes > MAX_TOTAL_UPLOAD_BYTES) {
      throw new Error(
        `Total upload size is ${formatUploadSize(totalBytes)} — maximum is ${formatUploadSize(MAX_TOTAL_UPLOAD_BYTES)} across all files. Please compress or resize your documents.`,
      );
    }

    const applicant = validateApplicant(fields, files);
    const siteOrigin = getSiteOrigin(request);
    await sendViaFormSubmit(toEmail, applicant, files, siteOrigin);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    const isClientError =
      message.includes("Please") ||
      message.includes("upload") ||
      message.includes("valid") ||
      message.includes("Unsupported") ||
      message.includes("too large") ||
      message.includes("Total upload") ||
      message.includes("maximum is");

    return NextResponse.json(
      { ok: false, error: message },
      { status: isClientError ? 400 : 500 },
    );
  }
}
