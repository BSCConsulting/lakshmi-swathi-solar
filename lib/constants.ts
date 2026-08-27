export const BRAND = {
  name: "Lakshmi Swathi Solar Power Systems",
  shortName: "Lakshmi Swathi",
  tagline: "Solar Power Systems",
  engineer: "Er. K. Harikrishna",
  engineerTitle: "M.Tech (Solar Electrical Engineer)",
  legalEntity: "Hari Krishna Kukkala",
  gstin: "37BDAPK4747C1ZR",
  location: "Palakol / Jinnuru, West Godavari, Andhra Pradesh",
  partner: "Australian Premium Solar (APS) (India) Ltd.",
  partnerValidThrough: "March 2027",
  phone: "+919885525443",
  phoneDisplay: "+91 98855 25443",
  whatsapp: "+918520804909",
  whatsappDisplay: "+91 85208 04909",
  email: "harikrishna.k899@gmail.com",
  teluguTooltip: "గవర్నమెంట్ సబ్సిడీతో ఉచిత విద్యుత్",
  teluguSubsidy:
    "ముందుగా సోలార్ సిస్టమ్ పూర్తి ధర చెల్లించాలి. అమర్చిన 1 లేదా 2 నెలల్లో సబ్సిడీ మొత్తం నేరుగా మీ బ్యాంక్ ఖాతాలో జమ చేయబడుతుంది.",
} as const;

export const HUBS = [
  {
    id: "palakol",
    city: "Palakol",
    role: "Headquarters",
    region: "West Godavari",
    discom: "APEPDCL",
    discomFull: "Andhra Pradesh Eastern Power Distribution Company",
    coverage: "North-coastal Andhra — from Srikakulam to Eluru",
    accent: "from-sun-500 to-sun-600",
  },
  {
    id: "guntur",
    city: "Guntur",
    role: "Central Hub",
    region: "Guntur District",
    discom: "APCPDCL",
    discomFull: "Andhra Pradesh Central Power Distribution Corporation",
    coverage: "Krishna, NTR, Palnadu, Bapatla and Prakasam",
    accent: "from-solar-600 to-solar-700",
  },
  {
    id: "tirupati",
    city: "Tirupati",
    role: "Southern Hub",
    region: "Tirupati District",
    discom: "APSPDCL",
    discomFull: "Andhra Pradesh Southern Power Distribution Company",
    coverage: "Nellore, Chittoor, Kadapa, Kurnool and Anantapur",
    accent: "from-navy-700 to-navy-900",
  },
] as const;

export const HARDWARE_PARTNERS = [
  "Australian Premium Solar",
  "Tata Power Solar",
  "Adani Solar",
  "Waaree",
  "Vikram Solar",
  "RenewSys",
  "Solex",
  "Premier Solar",
] as const;

export const BANK_PARTNERS = [
  "SBI",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "PNB",
  "Indian Bank",
  "Bank of Baroda",
  "IndusInd",
  "Union Bank",
  "Canara Bank",
] as const;

export const LOAN_DOCS = [
  { id: "passbook", label: "Bank Account Passbook (Aadhaar-linked for DBT)" },
  { id: "photos", label: "Passport Size Photographs" },
  { id: "bill", label: "Latest Electricity Bill (Current Bill)" },
  { id: "contact", label: "Phone Number & Active Email ID" },
  { id: "aadhaar", label: "Aadhaar Card" },
  { id: "pan", label: "PAN Card & Rooftop Photo" },
] as const;

export const SUBSIDY_SLABS = [
  {
    kw: "1 kW",
    subsidy: "₹30,000",
    bills: "₹1,000 – ₹1,500",
    units: "100–120 Units/mo",
    highlight: false,
    note: "Starter rooftop",
  },
  {
    kw: "2 kW",
    subsidy: "₹60,000",
    bills: "₹1,500 – ₹2,500",
    units: "200–240 Units/mo",
    highlight: false,
    note: "Small family home",
  },
  {
    kw: "3 kW",
    subsidy: "₹78,000",
    bills: "₹2,500 – ₹4,000",
    units: "300–360 Units/mo",
    highlight: true,
    note: "Sweet spot · Max CFA",
  },
  {
    kw: "5–10 kW+",
    subsidy: "₹78,000 + export credits",
    bills: "₹4,000 – ₹25,000+",
    units: "500–1,200+ Units/mo",
    highlight: false,
    note: "High net-metering",
  },
] as const;

export const PIPELINE_STEPS = [
  {
    n: 1,
    title: "Consumer Registration",
    detail: "Register on the National Portal for Rooftop Solar with Aadhaar and electricity connection details.",
    owner: "Consumer",
  },
  {
    n: 2,
    title: "Application Submission",
    detail: "Submit rooftop solar application under PM Surya Ghar: Muft Bijli Yojana with DISCOM mapping.",
    owner: "Consumer",
  },
  {
    n: 3,
    title: "DISCOM Feasibility Approval",
    detail: "Your DISCOM reviews load, transformer capacity and issues technical feasibility.",
    owner: "DISCOM",
  },
  {
    n: 4,
    title: "Vendor Selection",
    detail: "Select Lakshmi Swathi Solar Power Systems as your empanelled vendor on the portal.",
    owner: "Consumer",
  },
  {
    n: 5,
    title: "Upload Agreement",
    detail: "Work order and consumer-vendor agreement uploaded — handled entirely by our team.",
    owner: "Lakshmi Swathi Solar",
  },
  {
    n: 6,
    title: "Turnkey Installation",
    detail: "Tier-1 modules, string/hybrid inverter, ACDB/DCDB, earthing and structure — engineered on-site.",
    owner: "Lakshmi Swathi Solar",
  },
  {
    n: 7,
    title: "DISCOM Site Inspection",
    detail: "Utility inspects installation, safety clearances and metering readiness.",
    owner: "DISCOM",
  },
  {
    n: 8,
    title: "Commissioning & Net-Meter Sync",
    detail: "Bi-directional meter commissioning and grid synchronisation with generation start.",
    owner: "DISCOM",
  },
  {
    n: 9,
    title: "Subsidy Request Submission",
    detail: "We file the CFA claim pack with geo-tagged photos, invoices and commissioning documents.",
    owner: "Lakshmi Swathi Solar",
  },
  {
    n: 10,
    title: "REC Direct Subsidy Disbursal",
    detail: "Central financial assistance credited as DBT to your Aadhaar-linked bank account.",
    owner: "REC",
  },
] as const;

export type PipelineOwner =
  | "Consumer"
  | "Lakshmi Swathi Solar"
  | "DISCOM"
  | "REC";
