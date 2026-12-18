import * as cheerio from "cheerio";

const portals = [
  { force: "ARMY", url: "https://www.joinpakarmy.gov.pk" },
  { force: "NAVY", url: "https://www.joinpaknavy.gov.pk" },
  { force: "AIRFORCE", url: "https://www.joinpaf.gov.pk" },
];

const ignorePattern =
  /faq|test pattern|practice test|registration slips?|join pak army|join paf|join pak navy|login|register|contact|about|privacy|terms|home/i;

const vacancyPattern =
  /course|cadet|sailor|airman|pilot|commission|induction|vacanc|job|entry|soldier|lady|afns|gdp|cae/i;

async function fetchHtml(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.text();
}

async function fetchWithPlaywright(url) {
  const { chromium } = await import("playwright");
  const launchTargets = process.env.PLAYWRIGHT_EXECUTABLE_PATH
    ? [{ executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }]
    : [
        { channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" },
        { channel: "msedge" },
        {},
      ];
  let browser;
  let launchError;

  for (const target of launchTargets) {
    try {
      browser = await chromium.launch({ headless: true, ...target });
      break;
    } catch (error) {
      launchError = error;
      console.warn(
        "[Vacancy Fetch Browser Fallback]:",
        error.cause?.message || error.message
      );
    }
  }

  if (!browser) throw launchError;

  try {
    const page = await browser.newPage({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 35000 });
    await page.waitForTimeout(4000);
    return await page.content();
  } finally {
    await browser.close();
  }
}

export function parseVacanciesFromHtml(html, portal) {
  const $ = cheerio.load(html);
  const items = [];
  const seen = new Set();

  $("a, h2, h3, h4, .news-title, .marquee a, img[alt]").each((_, element) => {
    const isImage = element.tagName?.toLowerCase() === "img";
    const title = (isImage ? $(element).attr("alt") : $(element).text())
      ?.replace(/\s+/g, " ")
      .trim();
    const href = isImage
      ? $(element).closest("a").attr("href") || portal.url
      : $(element).attr("href") || portal.url;

    if (!title || title.length < 6 || title.length > 140) return;
    if (ignorePattern.test(title) || !vacancyPattern.test(title)) return;

    const key = `${portal.force}:${title.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);

    let sourceUrl = portal.url;
    try {
      sourceUrl = new URL(href, portal.url).toString();
    } catch {
      sourceUrl = portal.url;
    }

    items.push({
      force: portal.force,
      title,
      eligibility: "Check Official Notification",
      lastDate: null,
      sourceUrl,
    });
  });

  return items;
}

export async function fetchOfficialVacancies() {
  const items = [];
  const sources = [];

  for (const portal of portals) {
    try {
      let html = await fetchHtml(portal.url);
      let portalItems = parseVacanciesFromHtml(html, portal);

      if (portalItems.length === 0) {
        console.log(`[Vacancy Fetch - ${portal.force}]: Trying Playwright...`);
        try {
          html = await fetchWithPlaywright(portal.url);
          portalItems = parseVacanciesFromHtml(html, portal);
        } catch (error) {
          const message = error.cause?.message || error.message;
          console.error(
            `[Vacancy Fetch Fallback Error - ${portal.force}]:`,
            message
          );
          sources.push({
            force: portal.force,
            detected: 0,
            fallbackError: message,
          });
          continue;
        }
      }

      console.log(
        `[Vacancy Fetch - ${portal.force}]: Detected ${portalItems.length} items`
      );
      items.push(...portalItems);
      sources.push({ force: portal.force, detected: portalItems.length });
    } catch (error) {
      const message = error.cause?.message || error.message;
      console.error(
        `[Vacancy Fetch Error - ${portal.force}]:`,
        message
      );
      sources.push({ force: portal.force, error: message });
    }
  }

  if (sources.every((source) => source.error)) {
    throw new Error("Unable to fetch vacancy data from any official portal.");
  }

  return { items, sources };
}
