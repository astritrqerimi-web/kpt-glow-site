/** Official business facts confirmed by the owner on 2026-12-26. */
export const COMPANY_LEGAL_NAME = "KPT Consulting L.L.C.";

export const BUSINESS_HOURS = {
  al: "E hënë–E shtunë: 09:00–17:00 · E diel: Mbyllur",
  en: "Monday–Saturday: 09:00–17:00 · Sunday: Closed",
};

export const BUSINESS_HOURS_DAILY = {
  al: "E hënë: 09:00–17:00\nE martë: 09:00–17:00\nE mërkurë: 09:00–17:00\nE enjte: 09:00–17:00\nE premte: 09:00–17:00\nE shtunë: 09:00–17:00\nE diel: Mbyllur",
  en: "Monday: 09:00–17:00\nTuesday: 09:00–17:00\nWednesday: 09:00–17:00\nThursday: 09:00–17:00\nFriday: 09:00–17:00\nSaturday: 09:00–17:00\nSunday: Closed",
};

export const BUSINESS_OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday"],
    opens: "00:00",
    closes: "00:00",
  },
];