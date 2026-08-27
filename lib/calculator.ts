export type CalcInput = {
  bill: number;
  roofSqft: number;
};

export type CalcResult = {
  kw: number;
  minUnits: number;
  maxUnits: number;
  teluguUnits: string;
  subsidy: number;
  paybackMin: number;
  paybackMax: number;
  roofOk: boolean;
  roofNeeded: number;
};

const COST_PER_KW = 72_000;
const TARIFF = 7.2;
const UNITS_LOW = 100;
const UNITS_HIGH = 120;
const SQFT_PER_KW = 90;

export function recommendKw(bill: number): number {
  if (bill <= 1500) return 1;
  if (bill <= 2500) return 2;
  if (bill <= 4000) return 3;
  if (bill <= 6000) return 5;
  if (bill <= 9000) return 6;
  if (bill <= 12000) return 8;
  if (bill <= 18000) return 10;
  return 15;
}

export function centralSubsidy(kw: number): number {
  if (kw <= 0) return 0;
  if (kw <= 1) return 30_000;
  if (kw <= 2) return 60_000;
  return 78_000;
}

export function calculateSavings({ bill, roofSqft }: CalcInput): CalcResult {
  const billKw = recommendKw(bill);
  // Do not fall back to billKw when floor() is 0 — that ignored undersized roofs.
  const roofKw = Math.max(1, Math.floor(roofSqft / SQFT_PER_KW));
  const roofOk = roofSqft >= billKw * SQFT_PER_KW || roofSqft === 0;
  const kw = roofSqft > 0 ? Math.min(billKw, roofKw) : billKw;

  const subsidy = centralSubsidy(kw);
  const netCost = Math.max(kw * COST_PER_KW - subsidy, kw * 22_000);
  const annualSavings = Math.max(kw * UNITS_LOW * TARIFF * 12, bill * 10);
  const payback = netCost / Math.max(annualSavings, 1);
  const paybackMin = +Math.max(2.5, payback * 0.9).toFixed(1);
  const paybackMax = +Math.max(paybackMin + 0.7, payback * 1.15).toFixed(1);

  return {
    kw,
    minUnits: kw * UNITS_LOW,
    maxUnits: kw * UNITS_HIGH,
    teluguUnits: `నెలకు ${kw * UNITS_LOW}-${kw * UNITS_HIGH} యూనిట్లు`,
    subsidy,
    paybackMin,
    paybackMax,
    roofOk,
    roofNeeded: billKw * SQFT_PER_KW,
  };
}

export function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
