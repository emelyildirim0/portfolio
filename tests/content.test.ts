import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getPosts, getReadingMinutes, getTranslatedSlug } from "../src/content/posts.ts";
import nextConfig from "../next.config.ts";
import { getOtherWork, getProject, getProjects } from "../src/content/projects.ts";
import { getScreens } from "../src/content/screens.ts";
import { formatDate, localePath } from "../src/lib/i18n.ts";

// These addresses are already public: they must stay or redirect to a page that exists.
test("existing addresses are kept or redirected", async () => {
  const redirects = await nextConfig.redirects!();
  for (const slug of ["muhendislik-operasyon-yonetim-sistemi", "crm-helpdesk-surec-modulu", "dashboard-operasyonel-raporlama"]) {
    for (const prefix of ["", "/en"]) {
      const target = redirects.find((item) => item.source === `${prefix}/projects/${slug}`)?.destination ?? "";
      assert.ok(target.startsWith(`${prefix}/projects`), slug);
      const targetSlug = target.split("/projects/")[1];
      if (targetSlug) assert.ok(getProject("tr", targetSlug), targetSlug);
    }
  }
  assert.deepEqual(getPosts("tr").map((post) => post.slug), [
    "oracle-plsql-kurumsal-paket-tasarimi",
    "crm-helpdesk-surec-tasarimi",
    "performansli-sql-icin-kontrol-listesi",
  ]);
});

test("every post and project has an English version", () => {
  const letters = /[ğşıİ]/;
  assert.equal(getPosts("tr").length, getPosts("en").length);
  for (const post of getPosts("en")) assert.doesNotMatch(JSON.stringify(post), letters);
  for (const project of getProjects("en")) assert.doesNotMatch(JSON.stringify(project), letters);
  assert.equal(getOtherWork("tr").length, getOtherWork("en").length);
  assert.doesNotMatch(JSON.stringify(getOtherWork("en")), letters);
});

test("every project screen exists with the stated size", () => {
  for (const { slug } of getProjects("tr")) {
    for (const { src, width, height } of getScreens("tr", slug)) {
      const file = readFileSync(`public${src}`);
      assert.deepEqual([file.readUInt32BE(16), file.readUInt32BE(20)], [width, height], src);
    }
  }
});

test("translated slugs lead back to the original post", () => {
  for (const { slug } of getPosts("tr")) {
    assert.equal(getTranslatedSlug("en", getTranslatedSlug("tr", slug)), slug);
  }
});

test("language paths and dates", () => {
  assert.equal(localePath("tr", "/blog"), "/blog");
  assert.equal(localePath("en", "/"), "/en");
  assert.equal(localePath("en", "/blog"), "/en/blog");
  assert.equal(formatDate("tr", "2026-03-31"), "31 Mart 2026");
  assert.equal(formatDate("en", "2026-03-31"), "31 March 2026");
});

test("reading time is computed from the text", () => {
  const post = { ...getPosts("tr")[0], body: [{ type: "p" as const, text: "kelime ".repeat(401).trim() }] };
  assert.equal(getReadingMinutes(post), 3);
});
