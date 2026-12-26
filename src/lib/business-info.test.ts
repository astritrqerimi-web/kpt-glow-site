import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { BUSINESS_OPENING_HOURS, COMPANY_LEGAL_NAME } from "./business-info";

test("official business schedule opens Monday through Saturday from 09:00 to 17:00", () => {
  deepStrictEqual(BUSINESS_OPENING_HOURS[0], {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00",
  });
});

test("Sunday is explicitly closed in structured business hours", () => {
  deepStrictEqual(BUSINESS_OPENING_HOURS[1], {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday"],
    opens: "00:00",
    closes: "00:00",
  });
  strictEqual(COMPANY_LEGAL_NAME, "KPT Consulting L.L.C.");
});