import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export default function (eleventyConfig) {
  // Copy assets straight through to dist/ (css, img, fonts)
  eleventyConfig.addPassthroughCopy("src/assets");

  // Azure Static Web Apps reads staticwebapp.config.json from the root of the
  // DEPLOYED app content (dist/), not the repo root. Without this, Azure has
  // no routing rules, no CSP headers, and no custom 404 — every redirect and
  // every unmatched path falls through to Azure's bare default 404.
  eleventyConfig.addPassthroughCopy("staticwebapp.config.json");

  // Rebuild the browser when CSS changes, without a full restart
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addFilter("versionedAsset", (url) => {
    const bytes = readFileSync(new URL(`./src${url}`, import.meta.url));
    return `${url}?v=${createHash("sha256").update(bytes).digest("hex").slice(0, 12)}`;
  });

  // Footer copyright year — computed at build time so it never goes stale
  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  // Human-readable post dates: {{ page.date | postDate }}
  eleventyConfig.addFilter("postDate", (value) =>
    new Date(value).toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    })
  );

  // Machine-readable date for <time datetime="...">
  eleventyConfig.addFilter("htmlDateString", (value) =>
    new Date(value).toISOString().slice(0, 10)
  );

  // Full ISO timestamp for schema.org datePublished/dateModified
  eleventyConfig.addFilter("isoDate", (value) => new Date(value).toISOString());

  // Safe JSON encoding for JSON-LD. Produces a fully-quoted, escaped JSON
  // literal so untrusted copy (quotes, angle brackets, newlines) can be dropped
  // straight into a <script type="application/ld+json"> block without breaking it.
  eleventyConfig.addFilter("jsonify", (value) =>
    JSON.stringify(value === undefined ? null : value).replace(/</g, "\\u003c")
  );

  // Look up a site.people entry (an object keyed by slug) by its display name.
  // Used to resolve a post's plain-text `author` front matter back to a real,
  // linked Person — without relying on Nunjucks {% for %}/{% set %} scoping,
  // where a `set` inside a for-loop body does NOT leak to the outer scope and
  // silently produces null. Returns { key, person } or null.
  eleventyConfig.addFilter("personByName", (people, name) => {
    if (!people || !name) return null;
    const key = Object.keys(people).find((k) => people[k].name === name);
    return key ? { key, person: people[key] } : null;
  });

  // Blog posts collection, newest first
  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/blog/*.md").reverse()
  );

  // Strip internal HTML comments from shipped pages. The source .md/.njk files
  // keep their dev notes (OPTION A/B, TODO, porting rationale), but those never
  // reach production HTML — they'd leak build reasoning into view-source and add
  // page weight for no reader benefit. JSON-LD and inline <script> use no HTML
  // comments, so this only touches genuine <!-- ... --> markup.
  eleventyConfig.addTransform("stripHtmlComments", (content, outputPath) => {
    if (outputPath && outputPath.endsWith(".html")) {
      return content.replace(/<!--[\s\S]*?-->/g, "");
    }
    return content;
  });

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "dist",
    },
  };
}
