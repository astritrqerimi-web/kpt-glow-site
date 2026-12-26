// Kept apart from the page copy so the homepage bundle carries only these links.

/** Route paths of the service pages that exist. */
export type ServicePagePath =
  | "/sherbime/kontabilitet"
  | "/sherbime/deklarime-tatimore-tvsh"
  | "/sherbime/menaxhimi-i-pagave"
  | "/sherbime/regjistrim-biznesi"
  | "/sherbime/pasqyra-financiare"
  | "/sherbime/konsulence-tatimore-financiare";

/** Homepage service cards (by service id) that have a dedicated page. */
export const SERVICE_PAGE_BY_ID: Readonly<Record<string, ServicePagePath>> = {
  "5c718b1a-ca30-4546-8d31-d2b8f478c09c": "/sherbime/kontabilitet",
  "cdcca70a-8347-4379-8791-eb2b8ac9c1f4": "/sherbime/deklarime-tatimore-tvsh",
  "94151bbc-5441-4545-88f3-11cea2f5b04a": "/sherbime/menaxhimi-i-pagave",
  "23a43269-f122-4574-bc4a-ac43c563fe07": "/sherbime/regjistrim-biznesi",
  "f537375d-1d9a-44f2-98a7-ec419abcd7ba": "/sherbime/pasqyra-financiare",
  "d026d0df-eafd-492b-8011-0b4ce924e80c": "/sherbime/konsulence-tatimore-financiare",
};
