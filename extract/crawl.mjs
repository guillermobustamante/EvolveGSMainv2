/**
 * Wix content extractor for evolvegs.com
 * ---------------------------------------------------------------------------
 * WHY A BROWSER AND NOT curl/wget:
 *   Wix (Thunderbolt) renders page bodies client-side. A plain HTTP fetch of
 *   https://www.evolvegs.com/what-we-do returns the nav and footer and an
 *   EMPTY BODY. Verified. So every "download your website" tool will hand you
 *   hollow shells. We need a real browser that executes JS and waits for the
 *   content to paint.
 *
 * WHAT THIS DOES *NOT* DO:
 *   It does not scrape Wix's markup. Wix's DOM is absolutely-positioned divs
 *   with generated class names (#comp-lz8x4k2j) — porting that to Azure means
 *   inheriting Wix's mess forever. This extracts CONTENT ONLY: copy, headings,
 *   images, links, metadata. You then rebuild the markup from the design
 *   system in src/_includes/. That is the whole point of the exercise.
 *
 * USAGE:
 *   npm install
 *   npm run crawl:install     # one-time: downloads the Chromium binary
 *   npm run crawl             # writes everything into extract/output/
 *
 * OUTPUT:
 *   extract/output/content/<slug>.md    <- port this copy into src/<slug>.md
 *   extract/output/screens/<slug>-desktop.png
 *   extract/output/screens/<slug>-mobile.png
 *   extract/output/images/manifest.json <- every image + its original URL
 *   extract/output/report.json          <- metadata, links, word counts
 *
 * This is re-runnable and non-destructive to src/. It never writes into src/.
 */

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, "output");

const urls = JSON.parse(
  await import("node:fs").then((fs) =>
    fs.promises.readFile(resolve(HERE, "urls.json"), "utf8")
  )
);

/** Wix serves images through a transform segment:
 *    /media/087aa2_d20b26...~mv2.png/v1/fill/w_123,h_30,.../1.png
 *  Everything from /v1/ onward is a resize instruction. Strip it and you get
 *  the original upload at full resolution. */
function originalWixImage(url) {
  if (!url || !url.includes("static.wixstatic.com")) return url;
  const i = url.indexOf("/v1/");
  return i === -1 ? url : url.slice(0, i);
}

function slugify(pathname) {
  const s = pathname.replace(/^\/|\/$/g, "").replace(/\//g, "-");
  return s === "" ? "index" : s;
}

async function extractPage(page, url) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  // Wix lazy-loads on scroll; walk the page to force everything to paint.
  await page.evaluate(async () => {
    await new Promise((done) => {
      let y = 0;
      const step = () => {
        window.scrollBy(0, 600);
        y += 600;
        if (y < document.body.scrollHeight && y < 30000) setTimeout(step, 60);
        else {
          window.scrollTo(0, 0);
          setTimeout(done, 400);
        }
      };
      step();
    });
  });
  await page.waitForTimeout(600);

  return page.evaluate(() => {
    const meta = (sel, attr = "content") =>
      document.querySelector(sel)?.getAttribute(attr)?.trim() || null;

    // Wix wraps real content in #SITE_CONTAINER; the header/footer are
    // siblings we don't want. Fall back to <main> then <body>.
    const root =
      document.querySelector("#PAGES_CONTAINER") ||
      document.querySelector("main") ||
      document.body;

    const blocks = [];
    root
      .querySelectorAll("h1, h2, h3, h4, p, li, blockquote")
      .forEach((el) => {
        const text = el.innerText.trim();
        if (!text || text.length < 2) return;
        // Skip nav/footer chrome that slipped in
        if (/^(top of page|bottom of page|Use tab to navigate)/i.test(text)) return;
        blocks.push({ tag: el.tagName.toLowerCase(), text });
      });

    const images = [...root.querySelectorAll("img")]
      .map((img) => ({
        src: img.currentSrc || img.src,
        alt: img.alt || "",
        w: img.naturalWidth,
        h: img.naturalHeight,
      }))
      .filter((i) => i.src && !i.src.startsWith("data:") && i.w > 40);

    const links = [...root.querySelectorAll("a[href]")]
      .map((a) => ({ href: a.href, text: a.innerText.trim() }))
      .filter((l) => l.text);

    const iframes = [...root.querySelectorAll("iframe")]
      .map((f) => f.src)
      .filter(Boolean);

    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      ogTitle: meta('meta[property="og:title"]'),
      ogImage: meta('meta[property="og:image"]'),
      canonical: meta('link[rel="canonical"]', "href"),
      h1: root.querySelector("h1")?.innerText.trim() || null,
      blocks,
      images,
      links,
      iframes,
    };
  });
}

function toMarkdown(url, data) {
  const lines = [
    "---",
    `source: ${url}`,
    `title: ${JSON.stringify(data.title || "")}`,
    `description: ${JSON.stringify(data.description || "")}`,
    `extracted: ${new Date().toISOString()}`,
    "---",
    "",
    "<!-- RAW EXTRACT. Port the copy you're keeping into src/. Check it against",
    "     the cut list in README.md before you paste anything. -->",
    "",
  ];

  for (const b of data.blocks) {
    if (b.tag === "h1") lines.push(`# ${b.text}`, "");
    else if (b.tag === "h2") lines.push(`## ${b.text}`, "");
    else if (b.tag === "h3" || b.tag === "h4") lines.push(`### ${b.text}`, "");
    else if (b.tag === "li") lines.push(`- ${b.text}`);
    else if (b.tag === "blockquote") lines.push(`> ${b.text}`, "");
    else lines.push(b.text, "");
  }

  if (data.images.length) {
    lines.push("", "---", "", "## Images on this page", "");
    for (const img of data.images) {
      lines.push(`- \`${originalWixImage(img.src)}\` — alt: "${img.alt}"`);
    }
  }

  if (data.iframes.length) {
    lines.push("", "## Embeds", "");
    for (const f of data.iframes) lines.push(`- \`${f}\``);
  }

  return lines.join("\n");
}

async function main() {
  await mkdir(`${OUT}/content`, { recursive: true });
  await mkdir(`${OUT}/screens`, { recursive: true });
  await mkdir(`${OUT}/images`, { recursive: true });

  const browser = await chromium.launch();
  const report = [];
  const imageManifest = new Map();

  for (const url of urls) {
    const slug = slugify(new URL(url).pathname);
    process.stdout.write(`  ${slug.padEnd(28)} `);

    const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
    try {
      const data = await extractPage(page, url);

      await writeFile(`${OUT}/content/${slug}.md`, toMarkdown(url, data));
      await page.screenshot({
        path: `${OUT}/screens/${slug}-desktop.png`,
        fullPage: true,
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(500);
      await page.screenshot({
        path: `${OUT}/screens/${slug}-mobile.png`,
        fullPage: true,
      });

      for (const img of data.images) {
        const orig = originalWixImage(img.src);
        if (!imageManifest.has(orig)) {
          imageManifest.set(orig, { original: orig, alt: img.alt, usedOn: [] });
        }
        imageManifest.get(orig).usedOn.push(slug);
      }

      const words = data.blocks.reduce(
        (n, b) => n + b.text.split(/\s+/).length,
        0
      );
      report.push({
        url,
        slug,
        title: data.title,
        description: data.description,
        h1: data.h1,
        words,
        images: data.images.length,
        iframes: data.iframes,
        outboundLinks: data.links.length,
      });
      console.log(`ok  ${String(words).padStart(5)} words  ${data.images.length} imgs`);
    } catch (err) {
      console.log(`FAIL  ${err.message}`);
      report.push({ url, slug, error: err.message });
    } finally {
      await page.close();
    }
  }

  await browser.close();

  await writeFile(
    `${OUT}/images/manifest.json`,
    JSON.stringify([...imageManifest.values()], null, 2)
  );
  await writeFile(`${OUT}/report.json`, JSON.stringify(report, null, 2));

  const ok = report.filter((r) => !r.error).length;
  console.log(`\nDone. ${ok}/${report.length} pages extracted -> extract/output/`);
  console.log("Next: read output/report.json, then port copy page by page into src/.");
}

main();
