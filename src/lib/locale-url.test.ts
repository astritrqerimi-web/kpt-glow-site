import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { isLocalizablePath, langFromHref, localizePath, splitLocalePath } from "./locale-url";
import { localeHead } from "./seo";

test("English addresses map to the same page as the Albanian ones", () => {
  deepStrictEqual(splitLocalePath("/en"), { lang: "en", path: "/" });
  deepStrictEqual(splitLocalePath("/en/"), { lang: "en", path: "/" });
  deepStrictEqual(splitLocalePath("/en/llogarite-pagen"), { lang: "en", path: "/llogarite-pagen" });
  deepStrictEqual(splitLocalePath("/llogarite-pagen"), { lang: "sq", path: "/llogarite-pagen" });
  // A path that merely starts with "en" is not the English prefix.
  deepStrictEqual(splitLocalePath("/enterprise"), { lang: "sq", path: "/enterprise" });
  strictEqual(langFromHref("/en/lajme?q=tvsh#top"), "en");
  strictEqual(langFromHref("https://www.kptconsulting.al/lajme"), "sq");
});

test("only public pages get an English address", () => {
  strictEqual(localizePath("/", "en"), "/en");
  strictEqual(localizePath("/afatet-e-deklarimit", "en"), "/en/afatet-e-deklarimit");
  strictEqual(localizePath("/lajme/abc", "en"), "/en/lajme/abc");
  strictEqual(localizePath("/llogarite-pagen", "sq"), "/llogarite-pagen");
  for (const path of ["/admin", "/auth", "/sitemap.xml", "/api/public/img/x.webp"]) {
    strictEqual(isLocalizablePath(path), false);
    strictEqual(localizePath(path, "en"), path);
  }
});

test("each language is its own canonical and names the other as alternate", () => {
  const en = localeHead("en", "/llogarite-pagen");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/llogarite-pagen");
  const sq = localeHead("sq", "/llogarite-pagen");
  strictEqual(sq.canonical, "https://www.kptconsulting.al/llogarite-pagen");
  // Reciprocal: both versions list the identical alternate set.
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
  deepStrictEqual(sq.links.slice(1), [
    { rel: "alternate", hrefLang: "sq", href: "https://www.kptconsulting.al/llogarite-pagen" },
    { rel: "alternate", hrefLang: "en", href: "https://www.kptconsulting.al/en/llogarite-pagen" },
    { rel: "alternate", hrefLang: "x-default", href: "https://www.kptconsulting.al/llogarite-pagen" },
  ]);
  strictEqual(localeHead("en", "/").canonical, "https://www.kptconsulting.al/en");
});

test("the accounting service page has a translated English address", () => {
  strictEqual(localizePath("/sherbime/kontabilitet", "en"), "/en/services/accounting");
  strictEqual(localizePath("/sherbime/kontabilitet", "sq"), "/sherbime/kontabilitet");
  deepStrictEqual(splitLocalePath("/en/services/accounting"), { lang: "en", path: "/sherbime/kontabilitet" });
  deepStrictEqual(splitLocalePath("/sherbime/kontabilitet"), { lang: "sq", path: "/sherbime/kontabilitet" });
  const sq = localeHead("sq", "/sherbime/kontabilitet");
  const en = localeHead("en", "/sherbime/kontabilitet");
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/kontabilitet");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/accounting");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
  deepStrictEqual(sq.links.slice(1), [
    { rel: "alternate", hrefLang: "sq", href: "https://www.kptconsulting.al/sherbime/kontabilitet" },
    { rel: "alternate", hrefLang: "en", href: "https://www.kptconsulting.al/en/services/accounting" },
    { rel: "alternate", hrefLang: "x-default", href: "https://www.kptconsulting.al/sherbime/kontabilitet" },
  ]);
});

test("the tax filings and VAT page has a translated English address", () => {
  const path = "/sherbime/deklarime-tatimore-tvsh";
  strictEqual(localizePath(path, "en"), "/en/services/tax-filings-vat");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/tax-filings-vat"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/deklarime-tatimore-tvsh");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/tax-filings-vat");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});

test("the payroll management page has a translated English address", () => {
  const path = "/sherbime/menaxhimi-i-pagave";
  strictEqual(localizePath(path, "en"), "/en/services/payroll-management");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/payroll-management"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/menaxhimi-i-pagave");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/payroll-management");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});


test("the business registration page has a translated English address", () => {
  const path = "/sherbime/regjistrim-biznesi";
  strictEqual(localizePath(path, "en"), "/en/services/business-registration");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/business-registration"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/regjistrim-biznesi");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/business-registration");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});


test("the financial statements page has a translated English address", () => {
  const path = "/sherbime/pasqyra-financiare";
  strictEqual(localizePath(path, "en"), "/en/services/financial-statements");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/financial-statements"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/pasqyra-financiare");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/financial-statements");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});

test("the tax and financial consulting page has a translated English address", () => {
  const path = "/sherbime/konsulence-tatimore-financiare";
  strictEqual(localizePath(path, "en"), "/en/services/tax-financial-consulting");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/tax-financial-consulting"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/konsulence-tatimore-financiare");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/tax-financial-consulting");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});

test("the financial software page has a translated English address", () => {
  const path = "/sherbime/program-financiar-digjitalizim";
  strictEqual(localizePath(path, "en"), "/en/services/financial-software-digitalisation");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/financial-software-digitalisation"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/program-financiar-digjitalizim");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/financial-software-digitalisation");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});

test("the grant and subsidy page has a translated English address", () => {
  const path = "/sherbime/grante-subvencione";
  strictEqual(localizePath(path, "en"), "/en/services/grants-subsidies");
  strictEqual(localizePath(path, "sq"), path);
  deepStrictEqual(splitLocalePath("/en/services/grants-subsidies"), { lang: "en", path });
  const sq = localeHead("sq", path);
  const en = localeHead("en", path);
  strictEqual(sq.canonical, "https://www.kptconsulting.al/sherbime/grante-subvencione");
  strictEqual(en.canonical, "https://www.kptconsulting.al/en/services/grants-subsidies");
  deepStrictEqual(en.links.slice(1), sq.links.slice(1));
});
