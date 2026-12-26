import { test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { sitemapStaticPaths } from "./sitemap";

test("discoverable routes are included while private subtrees and internal routes stay excluded", () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const home = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
  const news = createRoute({ getParentRoute: () => root, path: "news", staticData: { sitemap: true } });
  const auth = createRoute({ getParentRoute: () => root, path: "auth", staticData: { sitemap: false } });
  const privateSection = createRoute({ getParentRoute: () => root, path: "staff", staticData: { sitemap: "exclude-subtree" } });
  const child = createRoute({ getParentRoute: () => privateSection, path: "tools", staticData: { sitemap: true } });
  const router = createRouter({ routeTree: root.addChildren([home, news, auth, privateSection.addChildren([child])]) });
  deepStrictEqual(sitemapStaticPaths(router), ["/", "/news"]);
});