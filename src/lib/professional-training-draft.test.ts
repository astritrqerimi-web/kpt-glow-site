import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { PROFESSIONAL_TRAINING_DRAFT } from "./professional-training-draft";
import { SERVICE_PAGE_BY_ID } from "./service-page-links";
import { isLocalizablePath } from "./locale-url";

test("the professional training draft has no public service-page discovery", () => {
  deepStrictEqual(PROFESSIONAL_TRAINING_DRAFT.discovery, {
    publicRoute: false,
    sitemap: false,
    serviceStructuredData: false,
  });
  strictEqual(SERVICE_PAGE_BY_ID["9db178d6-7e78-459a-9aad-c2cafc84fa10"], undefined);
  strictEqual(isLocalizablePath(PROFESSIONAL_TRAINING_DRAFT.requestedPaths.al), false);
});
