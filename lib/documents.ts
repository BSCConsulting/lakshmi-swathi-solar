export const INSTALLATION_DOCS = [
  { key: "aadhar", label: "Aadhaar", hint: "Front & back in one image or PDF" },
  { key: "pan", label: "PAN Card", hint: "Clear photo or PDF scan" },
  { key: "photo", label: "Passport Photo", hint: "JPG or PNG" },
  {
    key: "bank",
    label: "Blank Crossed Cheque / Bank Passbook",
    hint: "Cancelled cheque or passbook first page",
  },
  { key: "electricity", label: "Electricity Bill", hint: "Latest current bill" },
  { key: "house_tax", label: "House Tax", hint: "Receipt or assessment copy" },
  {
    key: "terrace",
    label: "Terrace Photo",
    hint: "Clear roof/terrace photo",
    optional: true,
  },
] as const;

export type InstallationDocKey = (typeof INSTALLATION_DOCS)[number]["key"];

export const DOC_ACCEPT_IMAGE_PDF =
  "image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf";
export const DOC_ACCEPT_IMAGE =
  "image/jpeg,image/png,image/webp,image/heic,image/heif";

export function requiredDocLabels(): string[] {
  return INSTALLATION_DOCS.filter(
    (doc) => !("optional" in doc && doc.optional),
  ).map((doc) => doc.label);
}

/** Combined size limit for all uploaded documents (FormSubmit / email delivery). */
export const MAX_TOTAL_UPLOAD_BYTES = 8 * 1024 * 1024;
export const MAX_TOTAL_UPLOAD_MB = 8;

export function formatUploadSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function totalUploadBytes(files: Record<string, File | null>): number {
  return Object.values(files).reduce((sum, file) => sum + (file?.size ?? 0), 0);
}

export function remainingUploadBytes(
  files: Record<string, File | null>,
  excludeKey?: string,
): number {
  const used = Object.entries(files).reduce(
    (sum, [key, file]) => (key === excludeKey ? sum : sum + (file?.size ?? 0)),
    0,
  );
  return Math.max(0, MAX_TOTAL_UPLOAD_BYTES - used);
}
