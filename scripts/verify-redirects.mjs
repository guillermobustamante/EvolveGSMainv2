/**
 * Verify every redirect in staticwebapp.config.json actually works.
 *
 * Run this against the Azure preview URL BEFORE you flip DNS, then again
 * against the live domain AFTER. Broken redirects are the single most common
 * way a site migration quietly loses its search rankings — and you only find
 * out weeks later in Search Console.
 *
 *   npm run verify -- https://your-app.azurestaticapps.net
 *   npm run verify -- https://www.evolvegs.com
 *
 * Exits non-zero if anything is wrong, so CI can gate on it.
 */

import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const base = (process.argv[2] || "").replace(/\/$/, "");

if (!base) {
  console.error("Usage: npm run verify -- https://your-app.azurestaticapps.net");
  process.exit(2);
}

const config = JSON.parse(
  await readFile(resolve(HERE, "..", "staticwebapp.config.json"), "utf8")
);

const rules = config.routes.filter((r) => r.redirect && !r.route.includes("*"));

console.log(`\nVerifying ${rules.length} redirects against ${base}\n`);

let failed = 0;

for (const rule of rules) {
  const url = base + rule.route;
  const want = rule.statusCode || 301;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const got = res.status;
    const location = res.headers.get("location") || "";
    const landed = location.replace(base, "") || location;
    const statusOk = got === want;
    const targetOk = landed === rule.redirect || location.endsWith(rule.redirect);

    if (statusOk && targetOk) {
      console.log(`  ok    ${rule.route}  ->  ${landed}  [${got}]`);
    } else {
      failed++;
      console.log(`  FAIL  ${rule.route}`);
      console.log(`        expected ${want} -> ${rule.redirect}`);
      console.log(`        got      ${got} -> ${landed || "(no location header)"}`);
    }
  } catch (err) {
    failed++;
    console.log(`  FAIL  ${rule.route}  ${err.message}`);
  }
}

// Every page should also actually exist. About/Services/Partners are
// homepage anchors, not standalone pages (see the redirect rules above for
// /about-us, /what-we-do, /partners), so they're deliberately not listed here.
const pages = [
  "/",
  "/document-management/",
  "/plm-integration/",
  "/power-bi/",
  "/file-preview/",
  "/copilot-readiness/",
  "/blog/",
  "/book/",
];

console.log(`\nChecking ${pages.length} pages return 200\n`);

for (const p of pages) {
  try {
    const res = await fetch(base + p, { redirect: "manual" });
    if (res.status === 200) console.log(`  ok    ${p}`);
    else {
      failed++;
      console.log(`  FAIL  ${p}  [${res.status}]`);
    }
  } catch (err) {
    failed++;
    console.log(`  FAIL  ${p}  ${err.message}`);
  }
}

console.log(
  failed === 0
    ? "\nAll good. Safe to proceed with the DNS cutover.\n"
    : `\n${failed} problem(s). Fix before flipping DNS.\n`
);

process.exit(failed === 0 ? 0 : 1);
