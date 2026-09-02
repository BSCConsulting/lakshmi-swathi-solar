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
  "image/jpeg,image/png,image/webp,application/pdf";
export const DOC_ACCEPT_IMAGE = "image/jpeg,image/png,image/webp";
