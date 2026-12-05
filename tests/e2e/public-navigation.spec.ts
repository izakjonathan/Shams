import { expect, test } from "@playwright/test";
import { skipSplash, waitForRouteIdle } from "./helpers";

test.beforeEach(async ({ page }) => {
  await skipSplash(page);
});

test("mobile menu opens, closes, and returns interaction to the page", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.use.isMobile, "Mobile-menu lifecycle is covered in the mobile project.");
  await page.goto("/");
  const openButton = page.getByRole("button", { name: "Open navigation menu" });
  await openButton.click();

  await expect(page.getByRole("button", { name: "Close navigation menu" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
  await expect(page.locator("main")).toHaveJSProperty("inert", true);

  await page.getByRole("button", { name: "Close navigation menu" }).click();
  await expect(page.getByRole("dialog", { name: "Site navigation" })).not.toBeAttached();
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
});

test("artist page opens through the curtain and closes back to its lineup row", async ({ page }) => {
  await page.goto("/events/denmark#lineup");
  const artistLink = page.getByRole("link", { name: /View .* artist page/ }).first();
  const targetHref = await artistLink.getAttribute("href");
  const rowId = await artistLink.locator("..").getAttribute("id");
  expect(targetHref).toMatch(/^\/artists\//);

  await artistLink.click();
  await waitForRouteIdle(page);
  await expect(page).toHaveURL(new RegExp(`${targetHref}$`));
  await expect(page.locator(".artistPage h1")).toBeVisible();

  await page.getByRole("link", { name: "Close the artist page and return to the lineup" }).click();
  await waitForRouteIdle(page);
  await expect(page).toHaveURL(/\/events\/denmark$/);
  await expect(page.locator(`#${rowId}`)).toBeInViewport();
});

test("information page close returns to the footer", async ({ page }) => {
  await page.goto("/privacy");
  await page.getByRole("link", { name: /Close this page and return to the bottom/ }).click();
  await waitForRouteIdle(page);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("#site-footer")).toBeVisible();

  const footerContact = await page.evaluate(() => {
    const footer = document.querySelector("#site-footer");
    if (!footer) return false;
    const rect = footer.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    return rect.bottom >= viewportHeight - 4 && rect.top < viewportHeight;
  });
  expect(footerContact).toBe(true);
});

test("programme filters remain usable and publish their state accessibly", async ({ page }) => {
  await page.goto("/events/denmark#programme");
  const filters = page.getByRole("group", { name: "Filter programme" });
  await expect(filters).toBeVisible();

  const music = page.getByRole("button", { name: "Music" });
  await music.click();
  await expect(music).toHaveAttribute("aria-pressed", "true");
  const entries = page.locator(".programmeEntry");
  expect(await entries.count()).toBeGreaterThan(0);
  await expect(entries.locator(".programmeEntryMeta span:last-child").first()).toHaveText(/music/i);
});

test("the three primary routes work across viewport sizes", async ({ page }, testInfo) => {
  await page.goto("/");
  const nav = () => page.getByRole("navigation", { name: testInfo.project.use.isMobile ? "Mobile navigation" : "Primary navigation" });
  const openMenu = async () => {
    if (testInfo.project.use.isMobile) await page.getByRole("button", { name: "Open navigation menu" }).click();
  };
  await expect(page.locator("#mission, #gallery, #newsletter")).toHaveCount(3);
  await expect(page.locator("#lineup, #programme, #tickets")).toHaveCount(0);
  for (const [label, path] of [["Events in Denmark", "/events/denmark"], ["Events in UK", "/events/uk"], ["Home", "/"]]) {
    await openMenu();
    await expect(nav().getByRole("link")).toHaveText(["Home", "Events in Denmark", "Events in UK"]);
    await nav().getByRole("link", { name: label, exact: true }).click();
    await waitForRouteIdle(page);
    await expect(page).toHaveURL(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (path.endsWith("denmark")) await expect(page.locator("#lineup, #programme, #info, #tickets, #faq")).toHaveCount(5);
    if (path.endsWith("/uk")) {
      await expect(page.getByText("No UK events have been announced yet.")).toBeAttached();
      await expect(page.getByRole("heading", { name: "Previous events" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Get tickets" })).toHaveCount(0);
    }
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);
  }
});

test("old Copenhagen bookmarks still take readers to the relocated section", async ({ page }) => {
  await page.goto("/?view=legacy#tickets");
  await expect(page).toHaveURL(/\/events\/denmark\?view=legacy#tickets$/);
  await expect(page.locator("#tickets")).toBeInViewport();
});
