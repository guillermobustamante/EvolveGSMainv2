/* Generate Evolve Global Solutions OG share cards (1200x630, @2x) with Playwright.
   Brutalist house style: ink on white, hard rules, teal anchor, cyan sparingly,
   Sansation type — straight from the brand kit. */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const FONTS = path.join(ROOT, "src/assets/fonts");
const IMG = path.join(ROOT, "src/assets/img");
const OUT = IMG;

const b64 = (p) => fs.readFileSync(p).toString("base64");
const font = (f) => `data:font/woff2;base64,${b64(path.join(FONTS, f))}`;
const png = (f) => `data:image/png;base64,${b64(path.join(IMG, f))}`;

const FONT_CSS = `
@font-face{font-family:'Sansation';src:url('${font("Sansation_Light.woff2")}') format('woff2');font-weight:300;font-style:normal;}
@font-face{font-family:'Sansation';src:url('${font("Sansation_Regular.woff2")}') format('woff2');font-weight:400;font-style:normal;}
@font-face{font-family:'Sansation';src:url('${font("Sansation_Bold.woff2")}') format('woff2');font-weight:700;font-style:normal;}`;

const LOGO = png("logo.png");
const MARK = png("icon-512.png");

const SHELL = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>
${FONT_CSS}
:root{--teal:#007FA6;--cyan:#36C9E8;--ink:#1C1C1C;--ink-soft:#4A4A4A;--silver:#C8C8C8;--paper:#fff;
--mono:'Cascadia Mono',Consolas,'SF Mono',Menlo,monospace;--sans:'Sansation','Segoe UI',system-ui,Arial,sans-serif;}
*{box-sizing:border-box;margin:0;padding:0;}
html,body{width:1200px;height:630px;overflow:hidden;}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);position:relative;}
.card{position:absolute;inset:0;padding:70px 76px;display:flex;flex-direction:column;}
.topbar{position:absolute;top:0;left:0;right:0;height:10px;background:var(--teal);}
.eyebrow{font-family:var(--mono);font-size:19px;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);font-weight:400;}
h1{font-weight:700;text-transform:uppercase;letter-spacing:-.015em;line-height:.94;color:var(--ink);}
.teal{color:var(--teal);}
.lead{color:var(--ink-soft);font-weight:400;max-width:30ch;}
.rule{height:3px;background:var(--ink);}
.spacer{flex:1 1 auto;}
.foot{display:flex;align-items:flex-end;justify-content:space-between;}
.foot .site{font-family:var(--mono);font-size:23px;letter-spacing:.04em;color:var(--ink);text-transform:lowercase;}
.tags{display:flex;gap:12px;flex-wrap:wrap;}
.tag{font-family:var(--mono);font-size:19px;letter-spacing:.06em;text-transform:uppercase;
border:2px solid var(--ink);padding:8px 14px;color:var(--ink);}
.tag--teal{border-color:var(--teal);color:var(--teal);}
.tag--cyan{border-color:var(--cyan);color:#0d7d97;}
${inner.css||""}
</style></head><body>${inner.html}</body></html>`;

// ---- Card A: general brand -------------------------------------------------
const cardDefault = SHELL({
  css:`
  .cardA h1{font-size:118px;margin:20px 0 26px;}
  .cardA .lead{font-size:29px;line-height:1.35;margin-bottom:0;}
  .cardA .foot img{height:64px;}
  `,
  html:`<div class="card cardA">
    <div class="topbar"></div>
    <p class="eyebrow">Toronto, Canada · Microsoft 365 Consulting</p>
    <h1>We provide<br><span class="teal">value.</span></h1>
    <p class="lead">Boutique SharePoint, Microsoft&nbsp;365 &amp; Power Platform consulting. Migrations, approvals, PLM integration and Power&nbsp;BI.</p>
    <div class="spacer"></div>
    <div class="rule"></div>
    <div class="foot" style="margin-top:26px;">
      <img src="${LOGO}" alt="Evolve Global Solutions">
      <span class="site">evolvegs.com</span>
    </div>
  </div>`
});

// ---- Card B: ExtenView launch ----------------------------------------------
const cardExten = SHELL({
  css:`
  .cardB h1{font-size:82px;margin:18px 0 22px;}
  .cardB .lead{font-size:27px;line-height:1.36;max-width:34ch;margin-bottom:26px;}
  .cardB .foot{margin-top:24px;align-items:center;}
  .cardB .brandline{display:flex;align-items:center;gap:16px;}
  .cardB .brandline img{height:56px;width:56px;}
  .cardB .brandline b{font-size:26px;font-weight:700;text-transform:uppercase;letter-spacing:-.01em;}
  .cardB .brandline b em{font-style:normal;color:var(--teal);}
  `,
  html:`<div class="card cardB">
    <div class="topbar"></div>
    <p class="eyebrow">New · Coming to Microsoft AppSource</p>
    <h1>Open the file.<br><span class="teal">Stay in SharePoint.</span></h1>
    <p class="lead">View CAD, BIM, BPMN &amp; diagram files right inside your document library. No download, no desktop app.</p>
    <div class="tags">
      <span class="tag">BPMN</span>
      <span class="tag">IFC · BIM</span>
      <span class="tag">STEP · CAD</span>
      <span class="tag tag--teal">draw.io</span>
      <span class="tag tag--cyan">Mermaid</span>
    </div>
    <div class="spacer"></div>
    <div class="rule"></div>
    <div class="foot">
      <div class="brandline">
        <img src="${MARK}" alt="">
        <b>ExtenView <em>for SharePoint</em></b>
      </div>
      <span class="site">evolvegs.com</span>
    </div>
  </div>`
});

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  const jobs = [
    { html: cardDefault, file: "og-default.png" },
    { html: cardExten, file: "og-extenview.png" },
  ];
  for (const j of jobs) {
    await page.setContent(j.html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const outPath = path.join(OUT, j.file);
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log("wrote", outPath);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
