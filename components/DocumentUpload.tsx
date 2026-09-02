"use client";

import { useRef, useState } from "react";
import { Upload, Send, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import { BRAND } from "@/lib/constants";
import {
  DOC_ACCEPT_IMAGE,
  DOC_ACCEPT_IMAGE_PDF,
  INSTALLATION_DOCS,
  MAX_TOTAL_UPLOAD_BYTES,
  MAX_TOTAL_UPLOAD_MB,
  formatUploadSize,
  remainingUploadBytes,
  totalUploadBytes,
} from "@/lib/documents";

type Status = { type: "idle" | "success" | "error"; message?: string };

function FileField({
  docKey,
  label,
  hint,
  optional,
  accept,
  selectedFile,
  onFile,
}: {
  docKey: string;
  label: string;
  hint: string;
  optional?: boolean;
  accept: string;
  selectedFile: File | null;
  onFile: (key: string, file: File | null) => boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <span id={`doc-label-${docKey}`} className="text-xs font-semibold text-navy/75">
        {label}{" "}
        {optional ? (
          <span className="font-normal text-navy/45">(optional)</span>
        ) : (
          <span className="text-sun-600">*</span>
        )}
      </span>
      <label
        htmlFor={`doc-${docKey}`}
        className={`mt-1.5 flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border px-4 py-5 text-center transition ${
          selectedFile
            ? "border-emerald-200 bg-emerald-50"
            : "border-navy/10 bg-white hover:border-sun-300 hover:bg-sun-50/40"
        }`}
      >
        <Upload
          className={`h-5 w-5 ${selectedFile ? "text-emerald-600" : "text-navy/35"}`}
          aria-hidden
        />
        <span className="text-xs text-navy/55">
          {selectedFile ? (
            <>
              <span className="block font-medium text-navy/75">{selectedFile.name}</span>
              <span className="mt-0.5 block text-[10px] text-emerald-700">
                {formatUploadSize(selectedFile.size)}
              </span>
            </>
          ) : (
            hint
          )}
        </span>
      </label>
      <input
        ref={inputRef}
        id={`doc-${docKey}`}
        name={docKey}
        type="file"
        accept={accept}
        required={!optional}
        aria-labelledby={`doc-label-${docKey}`}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0] ?? null;
          const accepted = onFile(docKey, file);
          if (!accepted && inputRef.current) {
            inputRef.current.value = "";
          }
        }}
      />
    </div>
  );
}

export function DocumentUpload() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [submitting, setSubmitting] = useState(false);
  const [files, setFiles] = useState<Record<string, File | null>>({});

  const totalBytes = totalUploadBytes(files);
  const budgetUsedPct = Math.min(
    100,
    (totalBytes / MAX_TOTAL_UPLOAD_BYTES) * 100,
  );
  const remainingBytes = MAX_TOTAL_UPLOAD_BYTES - totalBytes;

  function handleFile(key: string, file: File | null): boolean {
    if (file) {
      const room = remainingUploadBytes(files, key);
      if (file.size > room) {
        setStatus({
          type: "error",
          message:
            room <= 0
              ? `Total upload limit (${MAX_TOTAL_UPLOAD_MB} MB) reached. Remove a file or choose a smaller one.`
              : `"${file.name}" (${formatUploadSize(file.size)}) exceeds the remaining ${formatUploadSize(room)} of your ${MAX_TOTAL_UPLOAD_MB} MB total.`,
        });
        return false;
      }
    }

    setFiles((prev) => ({ ...prev, [key]: file }));
    if (status.type === "error") setStatus({ type: "idle" });
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "idle" });

    for (const doc of INSTALLATION_DOCS) {
      if ("optional" in doc && doc.optional) continue;
      if (!files[doc.key]) {
        setStatus({ type: "error", message: `Please upload: ${doc.label}` });
        return;
      }
    }

    if (totalBytes > MAX_TOTAL_UPLOAD_BYTES) {
      setStatus({
        type: "error",
        message: `Total upload size is ${formatUploadSize(totalBytes)}. Maximum is ${MAX_TOTAL_UPLOAD_MB} MB across all files — please compress or remove a file.`,
      });
      return;
    }

    const formData = new FormData(event.currentTarget);
    for (const [key, file] of Object.entries(files)) {
      if (file) formData.set(key, file);
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit-documents", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Upload failed. Please try again.");
      }

      setStatus({
        type: "success",
        message:
          "Documents submitted successfully. Our team will review and contact you shortly.",
      });
      formRef.current?.reset();
      setFiles({});
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Upload failed. Please call us if this continues.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="documents" className="scroll-mt-24 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun-600">
            PM Surya Ghar Application
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Upload Installation Documents
          </h2>
          <p className="mt-3 text-navy/65">
            Submit the documents below for subsidy processing and DISCOM
            net-metering. Files are emailed securely to our team at{" "}
            {BRAND.email}.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-5">
          <aside className="rounded-3xl border border-navy/10 bg-cream p-6 sm:p-7 lg:col-span-2">
            <h3 className="font-display text-lg font-semibold text-navy">
              Required documents
            </h3>
            <p className="mt-2 text-xs text-navy/55">
              Clear photos or PDF scans.{" "}
              <strong className="text-navy/70">
                Max {MAX_TOTAL_UPLOAD_MB} MB total
              </strong>{" "}
              across all files — compress images if needed.
            </p>
            <ol className="mt-5 space-y-3 text-sm text-navy/75">
              {INSTALLATION_DOCS.map((doc, index) => (
                <li key={doc.key} className="flex gap-2.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      "optional" in doc && doc.optional
                        ? "bg-navy/15 text-navy/60"
                        : "bg-navy text-white"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>
                    <strong>{doc.label}</strong>
                    {"optional" in doc && doc.optional ? (
                      <span className="text-navy/45"> (optional)</span>
                    ) : null}
                  </span>
                </li>
              ))}
              <li className="flex gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun-500 text-[11px] font-bold text-white">
                  {INSTALLATION_DOCS.length + 1}
                </span>
                <span>
                  <strong>Mobile Number</strong> &amp; <strong>Email ID</strong>{" "}
                  (filled in the form)
                </span>
              </li>
            </ol>
            <p className="mt-6 flex gap-2 text-xs text-navy/55">
              <ShieldCheck className="h-4 w-4 shrink-0 text-solar-600" aria-hidden />
              Files are sent directly to Lakshmi Swathi Solar — not stored on
              this website.
            </p>
          </aside>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-navy/10 bg-cream p-6 shadow-card sm:p-8 lg:col-span-3"
          >
            <div
              className="rounded-2xl border border-navy/10 bg-white px-4 py-3"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-navy/75">Upload budget</span>
                <span
                  className={
                    remainingBytes <= 512 * 1024
                      ? "font-bold text-sun-700"
                      : "font-medium text-navy/55"
                  }
                >
                  {formatUploadSize(totalBytes)} / {MAX_TOTAL_UPLOAD_MB} MB used
                  {remainingBytes > 0
                    ? ` · ${formatUploadSize(remainingBytes)} left`
                    : " · limit reached"}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy/5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    budgetUsedPct >= 100
                      ? "bg-red-500"
                      : budgetUsedPct >= 85
                        ? "bg-sun-500"
                        : "bg-emerald-500"
                  }`}
                  style={{ width: `${budgetUsedPct}%` }}
                />
              </div>
              <p className="mt-2 text-[10px] text-navy/45">
                Each new file must fit within the remaining space. With 6 required
                documents, aim for about{" "}
                {formatUploadSize(Math.floor(MAX_TOTAL_UPLOAD_BYTES / 6))} per file
                on average.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="applicant_name"
                  className="text-xs font-semibold text-navy/75"
                >
                  Full name (as on Aadhaar)
                </label>
                <input
                  id="applicant_name"
                  name="applicant_name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none ring-sun-400 focus:ring-2"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="mobile" className="text-xs font-semibold text-navy/75">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  required
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  className="mt-1.5 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none ring-sun-400 focus:ring-2"
                  placeholder="10-digit mobile"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-semibold text-navy/75">
                  Email ID
                </label>
                <input
                  id="email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  className="mt-1.5 w-full rounded-2xl border border-navy/10 bg-white px-4 py-3 text-sm text-navy outline-none ring-sun-400 focus:ring-2"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {INSTALLATION_DOCS.map((doc) => (
                <FileField
                  key={doc.key}
                  docKey={doc.key}
                  label={doc.label}
                  hint={doc.hint}
                  optional={"optional" in doc ? doc.optional : false}
                  accept={
                    doc.key === "photo" || doc.key === "terrace"
                      ? DOC_ACCEPT_IMAGE
                      : DOC_ACCEPT_IMAGE_PDF
                  }
                  selectedFile={files[doc.key] ?? null}
                  onFile={handleFile}
                />
              ))}
            </div>

            {status.type !== "idle" ? (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2 rounded-2xl px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border border-red-200 bg-red-50 text-red-900"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                )}
                <span>{status.message}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting || totalBytes > MAX_TOTAL_UPLOAD_BYTES}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sun-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-sun-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden />
              {submitting ? "Uploading documents…" : "Submit documents to Lakshmi Swathi Solar"}
            </button>
            <p className="text-center text-[10px] text-navy/45">
              Documents are emailed to {BRAND.email}. First-time setup may require
              a one-time FormSubmit activation link in your inbox.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
