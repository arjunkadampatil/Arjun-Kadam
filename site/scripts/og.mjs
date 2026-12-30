// Renders public/og.png (1200x630). Run: node scripts/og.mjs
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const font = (pkg, file) =>
  "data:font/woff2;base64," +
  readFileSync(
    `node_modules/@fontsource-variable/${pkg}/files/${file}`,
  ).toString("base64");

const photo =
  "data:image/webp;base64," +
  readFileSync("public/arjun-320.webp").toString("base64");

const html = `<!doctype html><html><head><style>
@font-face{font-family:Inter;src:url(${font("inter", "inter-latin-wght-normal.woff2")});font-weight:100 900}
@font-face{font-family:Jakarta;src:url(${font("plus-jakarta-sans", "plus-jakarta-sans-latin-wght-normal.woff2")});font-weight:200 800}
body{margin:0;width:1200px;height:630px;background:#0f172a;color:#cbd5e1;font-family:Inter;display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box}
.k{color:#a5b4fc;font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:26px}
h1{font-family:Jakarta;color:#fff;font-size:104px;font-weight:800;margin:18px 0 8px;letter-spacing:-.02em}
p{font-size:38px;margin:0;line-height:1.35}
.bar{margin-top:48px;width:180px;height:10px;border-radius:99px;background:linear-gradient(90deg,#4f46e5,#06b6d4)}
.u{position:absolute;right:96px;bottom:64px;font-size:26px;color:#94a3b8}
.ph{position:absolute;right:110px;top:150px;width:260px;height:260px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 8px #0f172a,0 0 0 14px rgba(6,182,212,.6)}
</style></head><body>
<div class="k">B.Tech CSE · Sitare University</div>
<h1>Arjun Kadam</h1>
<p>Builds across computer science:<br>full-stack, ML, data and systems.<br>Every project ships live.</p>
<div class="bar"></div>
<img class="ph" src="${photo}" alt="">
<div class="u">arjunkadam.vercel.app</div>
</body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.png" });
await browser.close();
