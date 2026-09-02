import { BRAND, BANK_PARTNERS, SUBSIDY_SLABS } from "./constants";
import { MAX_TOTAL_UPLOAD_MB, requiredDocLabels } from "./documents";

export type FaqCategory =
  | "about"
  | "subsidy"
  | "cost"
  | "process"
  | "documents"
  | "technical";

export type FaqAction =
  | { type: "scroll"; label: string; target: string }
  | { type: "whatsapp"; label: string; message: string }
  | { type: "call"; label: string };

export type FaqItem = {
  id: string;
  category: FaqCategory;
  q: string;
  a: string;
  keywords: string;
  actions?: FaqAction[];
};

export const FAQ_CATEGORIES: { id: FaqCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "about", label: "About Us" },
  { id: "subsidy", label: "Subsidy" },
  { id: "cost", label: "Cost & Savings" },
  { id: "process", label: "Process" },
  { id: "documents", label: "Documents" },
  { id: "technical", label: "Technical" },
];

/** Most-asked clarifications — surfaced on open. */
export const FAQ_POPULAR_IDS = [
  "subsidy-amounts",
  "pay-first-then-subsidy",
  "system-size",
  "documents-needed",
  "free-solar-scam",
  "subsidy-timing",
  "empanelled-vendor",
  "contact-engineer",
  "call-vs-whatsapp",
] as const;

const requiredDocs = requiredDocLabels().join(", ");

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "who-is-lakshmi-swathi",
    category: "about",
    q: "Who is Lakshmi Swathi Solar?",
    a: `${BRAND.name} is an empanelled rooftop solar vendor based in ${BRAND.location}. Turnkey PM Surya Ghar installations are engineered by ${BRAND.engineer} (${BRAND.engineerTitle}). Legal entity: ${BRAND.legalEntity}. GSTIN: ${BRAND.gstin}. Channel partner: ${BRAND.partner} (valid through ${BRAND.partnerValidThrough}).`,
    keywords: "company trust genuine registered vendor who",
  },
  {
    id: "contact-engineer",
    category: "about",
    q: "How do I contact the chief engineer?",
    a: `Call ${BRAND.phoneDisplay} for urgent site visits and voice discussions. WhatsApp ${BRAND.whatsappDisplay} for quotes, document sharing, and portal updates. Email: ${BRAND.email}. ${BRAND.contactNote}.`,
    keywords: "phone call whatsapp email contact harikrishna engineer",
    actions: [
      { type: "scroll", label: "Open calculator", target: "#calculator" },
      { type: "call", label: `Call ${BRAND.phoneDisplay}` },
      {
        type: "whatsapp",
        label: "WhatsApp now",
        message: "Hello Mr Harikrishna, I have a question about rooftop solar / PM Surya Ghar. Please help.",
      },
    ],
  },
  {
    id: "call-vs-whatsapp",
    category: "about",
    q: "Which number should I call vs WhatsApp?",
    a: `${BRAND.phoneDisplay} is the chief engineer's direct line — best for urgent calls and site-visit scheduling. ${BRAND.whatsappDisplay} is for detailed quotes, bill photos, document sharing, and portal status updates. Both reach ${BRAND.engineer}'s team.`,
    keywords: "call whatsapp which number difference phone",
    actions: [
      { type: "call", label: "Call engineer" },
      {
        type: "whatsapp",
        label: "Open WhatsApp",
        message: "Hello Mr Harikrishna, I have a question about rooftop solar.",
      },
    ],
  },
  {
    id: "service-areas",
    category: "about",
    q: "Which districts and DISCOMs do you cover?",
    a: "All 26 districts of Andhra Pradesh — mapped to APEPDCL (north-coastal, HQ Palakol), APCPDCL (central, hub Guntur), and APSPDCL (south, hub Tirupati). Select your district in the calculator to see which DISCOM serves you.",
    keywords: "district godavari guntur tirupati discom area coverage apepdcl apcpdcl apspdcl",
    actions: [{ type: "scroll", label: "DISCOM coverage map", target: "#coverage" }],
  },
  {
    id: "empanelled-vendor",
    category: "about",
    q: "Are you empanelled on the PM Surya Ghar national portal?",
    a: "Yes — Lakshmi Swathi Solar Power Systems is an empanelled vendor. On the national portal (pmsuryaghar.gov.in), you select us as your vendor after DISCOM feasibility approval. We handle portal uploads, work-order agreement, and subsidy claim filing.",
    keywords: "empanelled registered portal partner national vendor list",
    actions: [{ type: "scroll", label: "10-step process", target: "#pipeline" }],
  },
  {
    id: "aps-partner",
    category: "about",
    q: "What is the APS Channel Partner certificate?",
    a: `We are an authorised channel partner of ${BRAND.partner}, valid through ${BRAND.partnerValidThrough}. This means Tier-1 module supply, factory-backed warranties, and MNRE-compliant installation standards. See the Channel Partner Proof section on this page.`,
    keywords: "aps australian premium solar certificate partner proof genuine",
    actions: [{ type: "scroll", label: "View partner proof", target: "#partner" }],
  },
  {
    id: "subsidy-amounts",
    category: "subsidy",
    q: "How much PM Surya Ghar subsidy will I get?",
    a: `Central DBT (direct bank transfer) under PM Surya Ghar Muft Bijli Yojana: ${SUBSIDY_SLABS[0].subsidy} for 1 kW, ${SUBSIDY_SLABS[1].subsidy} for 2 kW, and ${SUBSIDY_SLABS[2].subsidy} for 3 kW and above (maximum CFA for residential). Paid to your Aadhaar-linked bank after net-meter commissioning — not as upfront cash.`,
    keywords: "78000 60000 30000 dbt amount subsidy cfa how much",
    actions: [{ type: "scroll", label: "Subsidy slab table", target: "#subsidy" }],
  },
  {
    id: "subsidy-eligibility",
    category: "subsidy",
    q: "Who is eligible for the ₹78,000 subsidy?",
    a: "Residential consumers with a valid DISCOM electricity connection, sufficient unshaded roof area, and registration on the PM Surya Ghar national portal. The 3 kW system is the sweet spot — maximum ₹78,000 CFA with typical generation of 300–360 units/month. Final eligibility is confirmed at portal and DISCOM stage.",
    keywords: "eligible qualify who can apply residential home owner",
  },
  {
    id: "commercial-subsidy",
    category: "subsidy",
    q: "Is subsidy available for shops, rice mills, or farms?",
    a: "PM Surya Ghar DBT is for residential rooftops only. Commercial, industrial, rice mill, cold storage, hospital, and agri-pump projects can use net-metering and tax/depreciation benefits — but not the same ₹78,000 home subsidy. We provide separate C&I energy audits and ROI reports.",
    keywords: "shop mill farm commercial agriculture rice business subsidy",
    actions: [{ type: "scroll", label: "C&I solar section", target: "#ci-solar" }],
  },
  {
    id: "pay-first-then-subsidy",
    category: "subsidy",
    q: "Do I pay the full system cost first and get subsidy later?",
    a: `${BRAND.teluguSubsidy} In practice: you pay for installation (or take a bank solar loan), the system is commissioned with net-metering, and then REC credits the CFA directly to your bank — typically 4–12 weeks after commissioning, depending on portal and DISCOM processing.`,
    keywords: "pay upfront first later loan emi cash flow when pay",
  },
  {
    id: "subsidy-timing",
    category: "subsidy",
    q: "When does subsidy money come to my bank account?",
    a: "After installation, DISCOM site inspection, bi-directional net-meter commissioning, and our subsidy claim submission (Step 9–10 on the portal). Typical timeline: 4–12 weeks after commissioning. We file the geo-tagged photo pack and invoices — you do not chase REC yourself.",
    keywords: "when credit bank account time how long dbt rec",
    actions: [{ type: "scroll", label: "Subsidy tracker steps", target: "#pipeline" }],
  },
  {
    id: "free-solar-scam",
    category: "subsidy",
    q: 'Is "free solar" or "100% free electricity" real? How do I avoid scams?',
    a: 'Quality solar is never completely free. PM Surya Ghar gives central DBT subsidy after net-metering — not upfront cash handouts. Avoid agents asking for Aadhaar OTP, payment to personal UPI accounts, or "government free panel" claims. Verify GSTIN, empanelment on the national portal, and physical vendor details before paying. Our GSTIN: ' +
      BRAND.gstin +
      ".",
    keywords: "free scam fraud fake agent safe trust muft bijli",
  },
  {
    id: "system-size",
    category: "cost",
    q: "What size solar system do I need for my home?",
    a: "Sizing follows your monthly bill and roof area (see the Instant Savings Calculator): up to ₹1,500 → 1 kW, ₹1,500–2,500 → 2 kW, ₹2,500–4,000 → 3 kW, and higher tiers for larger bills. Allow ~90 sq.ft per kW — if the roof is smaller, the calculator caps size accordingly.",
    keywords: "kw kilowatt size capacity bill how many",
    actions: [{ type: "scroll", label: "Use calculator", target: "#calculator" }],
  },
  {
    id: "cost-3kw",
    category: "cost",
    q: "How much does a 3 kW system cost after subsidy?",
    a: "Indicative gross cost ~₹2.1–2.4 lakh (Tier-1 modules, inverter, structure, installation — varies by roof and DISCOM). After ₹78,000 DBT, net cost is lower. Exact quotation only after site survey. Use the calculator for payback and generation estimates.",
    keywords: "price cost quotation 3kw lakh rupees",
    actions: [
      { type: "scroll", label: "Calculator", target: "#calculator" },
      { type: "scroll", label: "Generation & returns", target: "#metrics" },
    ],
  },
  {
    id: "zero-bill",
    category: "cost",
    q: "Can my electricity bill become zero?",
    a: "Many properly sized residential systems with net-metering bring bills near zero or very low — especially when generation matches your consumption pattern. Very high usage or undersized systems may still leave a balance. Export credits apply for surplus units sent to the grid.",
    keywords: "bill zero free electricity save muft",
  },
  {
    id: "bank-loan-emi",
    category: "cost",
    q: "Is bank loan or EMI available for solar?",
    a: `Yes — partner banks including ${BANK_PARTNERS.slice(0, 6).join(", ")}, and others shown in the partners carousel, offer collateral-free solar loans. EMI is often sized close to your monthly bill savings. Eligibility depends on bank norms and your profile.`,
    keywords: "loan emi finance zero upfront bank sbi hdfc",
    actions: [{ type: "scroll", label: "Bank partners", target: "#partners" }],
  },
  {
    id: "payback-period",
    category: "cost",
    q: "How long until I recover my investment?",
    a: "Typical residential payback: 3–5 years after subsidy, depending on system size, tariff, and usage. The Generation & Returns section shows a 25-year cumulative savings picture. Commercial/industrial projects often pay back faster due to daytime load.",
    keywords: "payback return investment roi years recover",
    actions: [{ type: "scroll", label: "25-year picture", target: "#metrics" }],
  },
  {
    id: "process-overview",
    category: "process",
    q: "What is the step-by-step PM Surya Ghar process?",
    a: "10 steps: (1) Portal registration → (2) Application → (3) DISCOM feasibility → (4) Select Lakshmi Swathi as vendor → (5) Agreement upload (we handle) → (6) Turnkey installation → (7) DISCOM inspection → (8) Net-meter commissioning → (9) Subsidy claim (we file) → (10) REC DBT to your bank.",
    keywords: "steps how it works procedure process timeline",
    actions: [{ type: "scroll", label: "Full pipeline tracker", target: "#pipeline" }],
  },
  {
    id: "total-timeline",
    category: "process",
    q: "How long from signup to power generation?",
    a: "Usually 4–8 weeks end-to-end. DISCOM feasibility and net-meter commissioning take the longest. Roof installation itself is typically 3–7 working days once feasibility is approved. We track portal and DISCOM status so you avoid repeated office visits.",
    keywords: "time duration how long weeks days when ready",
  },
  {
    id: "discom-visits",
    category: "process",
    q: "Do I need to visit DISCOM or the portal office myself?",
    a: "Minimal visits. You register on the national portal with Aadhaar and connection details. We handle feasibility follow-up, work-order upload, installation coordination, and subsidy claim filing. You provide documents, signatures, and site access when needed.",
    keywords: "discom office visit portal myself go",
  },
  {
    id: "already-applied-portal",
    category: "process",
    q: "I already applied on the portal — what should I do next?",
    a: "Share your portal application ID and DISCOM status on WhatsApp. If feasibility is approved, select Lakshmi Swathi Solar as vendor. If still pending, we guide document correction. If approved and vendor not selected, do that before work order — we then take over agreement upload and installation.",
    keywords: "already applied portal status next step registered",
    actions: [
      {
        type: "whatsapp",
        label: "Share portal status",
        message: "Hello Mr Harikrishna, I already applied on PM Surya Ghar portal. Please guide me on next steps.",
      },
    ],
  },
  {
    id: "documents-needed",
    category: "documents",
    q: "What documents are needed for PM Surya Ghar?",
    a: `Required: ${requiredDocs}. Optional: Terrace Photo. Also provide mobile number and email in the upload form. Clear phone photos or PDF scans — compress large images if needed.`,
    keywords: "documents required aadhar pan list cheque bill",
    actions: [{ type: "scroll", label: "Upload documents", target: "#documents" }],
  },
  {
    id: "upload-online",
    category: "documents",
    q: "Can I upload documents on this website?",
    a: `Yes — scroll to Upload Installation Documents. Files are emailed securely to ${BRAND.email} via our server. They are not stored on the website. First-time FormSubmit may send a one-time activation link to that inbox.`,
    keywords: "upload submit online website form email",
    actions: [{ type: "scroll", label: "Go to upload form", target: "#documents" }],
  },
  {
    id: "file-size-limits",
    category: "documents",
    q: "What are the file size limits for upload?",
    a: `Maximum ${MAX_TOTAL_UPLOAD_MB} MB combined across all files — not per file. With 6 required documents, aim for about 1.3 MB per file on average. Use your phone's compress or scan app if photos are too large. If upload fails, WhatsApp documents to ${BRAND.whatsappDisplay}.`,
    keywords: "large file size mb compress limit too big photo",
    actions: [{ type: "scroll", label: "Upload form", target: "#documents" }],
  },
  {
    id: "roof-suitable",
    category: "technical",
    q: "Is my roof suitable for solar?",
    a: "We assess roof strength (RCC terrace is ideal), shade from trees or water tanks between 9 AM–3 PM, south-facing tilt where possible, and wind load — important in Godavari and coastal AP. Sheet roofs need structural review. Share a terrace photo via upload or WhatsApp for a quick check.",
    keywords: "roof terrace rcc shade suitable strength",
  },
  {
    id: "net-metering",
    category: "technical",
    q: "How does net metering work?",
    a: "DISCOM installs a bi-directional meter. Solar units you generate offset your consumption. Surplus units exported to the grid earn credits on your bill per DISCOM rules. Net-meter commissioning (Step 8) must complete before subsidy DBT is released.",
    keywords: "net meter metering export grid bi-directional units",
  },
  {
    id: "ongrid-vs-hybrid",
    category: "technical",
    q: "On-grid vs hybrid with battery — which should I choose?",
    a: "On-grid (grid-tied): best for bill savings and PM Surya Ghar subsidy; needs stable grid connection. Hybrid + battery: backup during power cuts (fridge, Wi-Fi, borewell pump) — higher cost and may affect subsidy eligibility. We recommend after understanding your load and outage pattern.",
    keywords: "hybrid battery ongrid backup inverter power cut",
  },
  {
    id: "brands-warranty",
    category: "technical",
    q: "What panel brands and warranty do you provide?",
    a: `Tier-1 modules from partners such as ${["Australian Premium Solar", "Tata Power Solar", "Waaree"].join(", ")} — MNRE-compliant equipment, HDG structures for AP heat/humidity, and certified installation. Panels: ~25-year performance warranty. Inverter: typically 5–10 years (brand-dependent). Exact brands in your quotation.`,
    keywords: "brand panel inverter quality tier1 warranty maintenance",
    actions: [{ type: "scroll", label: "Hardware & bank partners", target: "#partners" }],
  },
  {
    id: "generation-expectation",
    category: "technical",
    q: "How many units will my system generate per month?",
    a: "Realistic AP benchmarks: ~100–120 units per kW per month (3.3–4 units/kW/day). A 3 kW system typically yields 300–360 units/month with a shadow-free south-facing roof. Seasonal variation applies — monsoon months are lower.",
    keywords: "units generation monthly yield kwh produce",
    actions: [{ type: "scroll", label: "Generation metrics", target: "#metrics" }],
  },
  {
    id: "existing-connection",
    category: "technical",
    q: "Can I install if I have an old meter or low sanctioned load?",
    a: "DISCOM checks sanctioned load and transformer capacity during feasibility (Step 3). If load is low, you may need a load enhancement application with the DISCOM before approval. Share your latest electricity bill — we assess feasibility before you invest.",
    keywords: "sanctioned load meter old low connection kw discom feasibility",
    actions: [
      {
        type: "whatsapp",
        label: "Send bill for check",
        message: "Hello Mr Harikrishna, I want to check DISCOM feasibility for rooftop solar. My monthly bill is Rs.",
      },
    ],
  },
  {
    id: "maintenance-service",
    category: "technical",
    q: "What happens after installation — maintenance and support?",
    a: `Contact ${BRAND.phoneDisplay} or WhatsApp ${BRAND.whatsappDisplay} for generation issues, inverter faults, or DISCOM meter problems. Periodic panel cleaning improves yield in dusty areas. We support existing clients across all three DISCOM zones.`,
    keywords: "maintenance service om support after install problem",
    actions: [
      {
        type: "whatsapp",
        label: "Report an issue",
        message: "Hello Mr Harikrishna, I need support for my Lakshmi Swathi solar installation.",
      },
    ],
  },
];

export const FAQ_BY_ID = Object.fromEntries(
  FAQ_ITEMS.map((item) => [item.id, item]),
) as Record<string, FaqItem>;

export function matchesFaqSearch(item: FaqItem, query: string): boolean {
  if (!query.trim()) return true;
  const hay = `${item.q} ${item.a} ${item.keywords}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

export function defaultActionsForFaq(item: FaqItem): FaqAction[] {
  if (item.actions?.length) return item.actions;

  const actions: FaqAction[] = [];

  if (item.category === "cost" || item.category === "subsidy") {
    actions.push({ type: "scroll", label: "Open calculator", target: "#calculator" });
  }
  if (item.category === "documents") {
    actions.push({ type: "scroll", label: "Upload documents", target: "#documents" });
  }
  if (item.category === "process") {
    actions.push({ type: "scroll", label: "View process", target: "#pipeline" });
  }

  actions.push({
    type: "whatsapp",
    label: "Ask on WhatsApp",
    message: `Hello Mr Harikrishna, I read your FAQ: "${item.q}" — I need more help please.`,
  });

  return actions;
}
