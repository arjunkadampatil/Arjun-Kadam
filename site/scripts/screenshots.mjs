// Captures the live sites shown on the project cards: npm run screenshots
import { chromium } from "@playwright/test";
import sharp from "sharp";

const SITES = {
  "team33-ats": "https://team33-ats-arjunkadam.vercel.app",
  clinicms: "https://clinicms-sigma.vercel.app",
  eventsphere: "https://eventsphere-arjunkadam.vercel.app",
  edusaathi: "https://edusaathi-arjunkadam.vercel.app",
  stocksense: "https://stocksense-arjunkadam.vercel.app",
  docmind: "https://docmind-arjunkadam.vercel.app",
  "careerpath-ai": "https://careerpath-arjunkadam.vercel.app",
  "mini-search-engine": "https://mini-search-arjunkadam.vercel.app",
  "gan-medaug": "https://gan-medical-augmentation.vercel.app",
  "speek-lang": "https://speek-lang.vercel.app",
  "campus-network-graph": "https://campus-network-arjunkadam.vercel.app",
  "stackoverflow-trends": "https://so-trends-arjunkadam.vercel.app",
  "matrix-lab": "https://matrix-lab-arjunkadam.vercel.app",
  "library-lending-tdd":
    "https://github.com/arjunkadampatil/library-lending-tdd",
  "karigari-andaz": "https://karigariandaz.myshopify.com",
};

// Pages that need a step before they show what the project does.
const ACTIONS = {
  // The interpreter API sleeps when idle: wake it, then run the example.
  "speek-lang": async (page) => {
    for (let i = 0; i < 6; i++) {
      await page.getByRole("button", { name: /^Run/ }).click();
      await page.waitForTimeout(5000);
      if (!(await page.getByText(/Server error/).isVisible())) break;
    }
  },
};

const only = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
for (const [name, url] of Object.entries(SITES)) {
  if (only.length && !only.includes(name)) continue;
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    colorScheme: "light",
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
  } catch {
    await page.waitForTimeout(3000); // some sites keep a socket open; take what has rendered
  }
  await ACTIONS[name]?.(page);
  await page.waitForTimeout(2500);
  const png = await page.screenshot();
  await sharp(png)
    .resize(960)
    .webp({ quality: 80 })
    .toFile(`src/assets/screens/${name}.webp`);
  console.log("saved", name);
  await context.close();
}
await browser.close();
