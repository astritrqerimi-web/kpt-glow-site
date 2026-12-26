import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { publicHeroTrust } from "./hero-trust";

const item = (id: string, is_active: boolean) => ({
  id, icon: "BadgeCheck", value_al: "1", value_en: "1", label_al: "a", label_en: "a", is_active, sort_order: 1,
});

test("hidden trust items are left out of the publicly readable record", () => {
  const full = { items: [item("a", true), item("b", false), item("c", true)], speed: 50, direction: "left", pause_on_hover: true };
  const pub = publicHeroTrust(full as never);
  deepStrictEqual(pub.items.map((i) => i.id), ["a", "c"]);
  strictEqual(JSON.stringify(pub).includes('"b"'), false);
  strictEqual(pub.speed, 50);
  strictEqual(full.items.length, 3);
});
