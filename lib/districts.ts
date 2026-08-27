export type DiscomCode = "APEPDCL" | "APCPDCL" | "APSPDCL";

export type District = {
  name: string;
  discom: DiscomCode;
  hub: "Palakol" | "Guntur" | "Tirupati";
};

export const DISTRICTS: District[] = [
  { name: "Srikakulam", discom: "APEPDCL", hub: "Palakol" },
  { name: "Vizianagaram", discom: "APEPDCL", hub: "Palakol" },
  { name: "Parvathipuram Manyam", discom: "APEPDCL", hub: "Palakol" },
  { name: "Alluri Sitharama Raju", discom: "APEPDCL", hub: "Palakol" },
  { name: "Visakhapatnam", discom: "APEPDCL", hub: "Palakol" },
  { name: "Anakapalli", discom: "APEPDCL", hub: "Palakol" },
  { name: "Kakinada", discom: "APEPDCL", hub: "Palakol" },
  { name: "Dr. B.R. Ambedkar Konaseema", discom: "APEPDCL", hub: "Palakol" },
  { name: "East Godavari", discom: "APEPDCL", hub: "Palakol" },
  { name: "West Godavari", discom: "APEPDCL", hub: "Palakol" },
  { name: "Eluru", discom: "APEPDCL", hub: "Palakol" },
  { name: "NTR", discom: "APCPDCL", hub: "Guntur" },
  { name: "Krishna", discom: "APCPDCL", hub: "Guntur" },
  { name: "Guntur", discom: "APCPDCL", hub: "Guntur" },
  { name: "Palnadu", discom: "APCPDCL", hub: "Guntur" },
  { name: "Bapatla", discom: "APCPDCL", hub: "Guntur" },
  { name: "Prakasam", discom: "APCPDCL", hub: "Guntur" },
  { name: "SPSR Nellore", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Tirupati", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Chittoor", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Annamayya", discom: "APSPDCL", hub: "Tirupati" },
  { name: "YSR Kadapa", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Nandyal", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Kurnool", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Anantapur", discom: "APSPDCL", hub: "Tirupati" },
  { name: "Sri Sathya Sai", discom: "APSPDCL", hub: "Tirupati" },
];

export const DISCOM_META: Record<
  DiscomCode,
  { label: string; color: string; zone: string }
> = {
  APEPDCL: {
    label: "APEPDCL · Eastern Zone",
    color: "bg-sun-50 text-sun-700 border-sun-200",
    zone: "Eastern",
  },
  APCPDCL: {
    label: "APCPDCL · Central Zone",
    color: "bg-solar-50 text-solar-700 border-solar-200",
    zone: "Central",
  },
  APSPDCL: {
    label: "APSPDCL · Southern Zone",
    color: "bg-navy-50 text-navy-800 border-navy-200",
    zone: "Southern",
  },
};

export function findDistrict(name: string): District | undefined {
  return DISTRICTS.find((d) => d.name === name);
}
