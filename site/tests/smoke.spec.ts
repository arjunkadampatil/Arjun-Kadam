import { expect, test, type Page } from "@playwright/test";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const GH = "https://github.com/arjunkadampatil/";
const cards: {
  title: string;
  live?: string;
  liveLabel?: string;
  code?: string;
}[] = [
  {
    title: "Team33 ATS",
    live: "https://team33-ats-arjunkadam.vercel.app",
    code: GH + "team33-ats",
  },
  {
    title: "ClinicMS",
    live: "https://clinicms-sigma.vercel.app",
    code: GH + "clinicms",
  },
  {
    title: "EventSphere",
    live: "https://eventsphere-arjunkadam.vercel.app",
    code: GH + "eventsphere",
  },
  {
    title: "eduSaathi",
    live: "https://edusaathi-arjunkadam.vercel.app",
    code: GH + "eduSaathi",
  },
  {
    title: "StockSense",
    live: "https://stocksense-arjunkadam.vercel.app",
    code: GH + "stocksense",
  },
  {
    title: "DocMind (RAG)",
    live: "https://docmind-arjunkadam.vercel.app",
    code: GH + "docmind",
  },
  {
    title: "CareerPath AI",
    live: "https://careerpath-arjunkadam.vercel.app",
    code: GH + "careerpath-ai",
  },
  {
    title: "Mini Search Engine",
    live: "https://mini-search-arjunkadam.vercel.app",
    code: GH + "mini-search-engine",
  },
  {
    title: "GAN MedAug",
    live: "https://gan-medical-augmentation.vercel.app",
    code: GH + "GAN-medicalAugmentation",
  },
  {
    title: "SPEEK Playground",
    live: "https://speek-lang.vercel.app",
    code: GH + "speek-lang",
  },
  {
    title: "Campus Network Graph",
    live: "https://campus-network-arjunkadam.vercel.app",
    code: GH + "campus-network-graph",
  },
  {
    title: "StackOverflow Trends",
    live: "https://so-trends-arjunkadam.vercel.app",
    code: GH + "stackoverflow-trends",
  },
  {
    title: "Matrix Decomposition Lab",
    live: "https://matrix-lab-arjunkadam.vercel.app",
    code: GH + "matrix-decomposition-lab",
  },
  { title: "Library Lending (TDD)", code: GH + "library-lending-tdd" },
  {
    title: "Karigari Andaz",
    live: "https://karigariandaz.myshopify.com",
    liveLabel: "Visit store",
  },
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

test("home renders every section without console errors or overflow", async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Arjun Kadam" }),
  ).toBeVisible();
  for (const name of [
    "Projects",
    "Karigari Andaz",
    "Experience",
    "Leadership",
    "Scholarships",
    "Skills",
    "Contact",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
  await expect(page.locator("#project-grid > li")).toHaveCount(15);
  await expect(page.getByText(/CGPA/i)).toHaveCount(0);
  await expect(page.locator('a[href*="onrender.com"]')).toHaveCount(0);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("filter chips show only matching projects", async ({ page }) => {
  await page.goto("/");
  const visible = page.locator("#project-grid > li:not([hidden])");
  const filters = page.locator("#filters");
  await filters.getByRole("button", { name: "GenAI & RAG" }).click();
  await expect(
    filters.getByRole("button", { name: "GenAI & RAG" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(visible).toHaveCount(2);
  await filters.getByRole("button", { name: "Startup" }).click();
  await expect(visible).toHaveCount(1);
  await expect(
    visible.getByRole("heading", { name: "Karigari Andaz" }),
  ).toBeVisible();
  await filters.getByRole("button", { name: "All" }).click();
  await expect(visible).toHaveCount(15);
});

test("each hero domain chip filters the grid to at least one project", async ({
  page,
}) => {
  await page.goto("/");
  const chips = page.locator("[data-domain]");
  const visible = page.locator("#project-grid > li:not([hidden])");
  const count = await chips.count();
  expect(count).toBe(11);
  for (let i = 0; i < count; i++) {
    const name = (await chips.nth(i).textContent())!.trim();
    await chips.nth(i).click();
    await expect(
      page.locator("#filters").getByRole("button", { name, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#projects-title")).toBeInViewport();
    expect(await visible.count(), name).toBeGreaterThan(0);
    for (const cats of await visible.evaluateAll((els) =>
      els.map((e) => (e as HTMLElement).dataset.cats!),
    )) {
      expect(cats.split("|"), name).toContain(name);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
  }
});

test("project card buttons have icons and the right links", async ({
  page,
}) => {
  await page.goto("/");
  for (const p of cards) {
    const card = page
      .locator("#project-grid > li")
      .filter({
        has: page.getByRole("heading", { name: p.title, exact: true }),
      });
    const live = card.locator("a[data-live]");
    const code = card.locator("a[data-code]");
    if (p.live) {
      await expect(live).toHaveAttribute("href", p.live);
      await expect(live.locator('svg[aria-hidden="true"]')).toHaveCount(1);
      await expect(live).toContainText(p.liveLabel ?? "Live");
    } else {
      await expect(live).toHaveCount(0);
    }
    if (p.code) {
      await expect(code).toHaveAttribute("href", p.code);
      await expect(code.locator('svg[aria-hidden="true"]')).toHaveCount(1);
      await expect(code).toContainText("Code");
    } else {
      await expect(code).toHaveCount(0);
    }
  }
  const library = page
    .locator("#project-grid > li")
    .filter({ hasText: "Library Lending (TDD)" });
  await expect(library.locator("a[data-live]")).toHaveCount(0);
  await expect(library.locator("a[data-code]")).toHaveCount(1);
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("404 page is served for unknown paths", async ({ page }) => {
  const errors = trackErrors(page);
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  expect(errors.filter((e) => !e.includes("404"))).toEqual([]);
});

test.describe("links", () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) < 400,
    "checked once, on desktop",
  );

  test("every link on the page returns 200", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.$$eval("a[href]", (as) => [
      ...new Set(as.map((a) => (a as HTMLAnchorElement).href)),
    ]);
    const targets = hrefs.filter((h) => h.startsWith("http"));
    const failures: string[] = [];
    for (const url of targets) {
      const res = await request
        .get(url, { headers: { "user-agent": UA }, timeout: 60_000 })
        .catch(() => null);
      let status = res?.status() ?? 0;
      if (status !== 200 && url.includes("leetcode.com/u/")) {
        // LeetCode puts profile pages behind a bot challenge; check the profile exists through its API instead.
        const username = new URL(url).pathname.split("/")[2];
        const api = await request.post("https://leetcode.com/graphql", {
          headers: { referer: "https://leetcode.com" },
          data: {
            query: "query($u:String!){matchedUser(username:$u){username}}",
            variables: { u: username },
          },
        });
        if ((await api.json()).data?.matchedUser?.username === username)
          status = 200;
      }
      // LinkedIn answers automated clients that are not signed in with 999.
      if (!(status === 200 || (url.includes("linkedin.com") && status === 999)))
        failures.push(`${status} ${url}`);
    }
    expect(failures).toEqual([]);
    expect(targets.length).toBeGreaterThan(30);
  });

  test("every Live button opens its site in a new tab", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const live = page.locator("a[data-live]");
    const count = await live.count();
    expect(count).toBe(14);
    for (let i = 0; i < count; i++) {
      const link = live.nth(i);
      const href = await link.getAttribute("href");
      const [popup] = await Promise.all([
        context.waitForEvent("page"),
        link.click(),
      ]);
      await popup.waitForLoadState("domcontentloaded", { timeout: 60_000 });
      const status = await popup.evaluate(
        () =>
          (
            performance.getEntriesByType(
              "navigation",
            )[0] as PerformanceNavigationTiming
          ).responseStatus,
      );
      expect(status, href!).toBe(200);
      expect(new URL(popup.url()).hostname).toBe(new URL(href!).hostname);
      await popup.close();
    }
  });
});
