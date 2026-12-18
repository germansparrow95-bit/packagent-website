import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const executablePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const outputDir = "qa";

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
});

const errors = [];

async function inspect(page, name) {
  page.on("pageerror", (error) => errors.push(`${name}: ${error.message}`));
  const layout = await page.evaluate(() => ({
    viewport: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    title: document.title,
  }));
  console.log(name, layout);

  if (layout.scrollWidth > layout.viewport + 1) {
    errors.push(`${name}: horizontal overflow ${layout.scrollWidth} > ${layout.viewport}`);
  }
}

const desktop = await browser.newPage({ viewport: { width: 1680, height: 950 } });
await desktop.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await desktop.locator("h1").first().waitFor();
await desktop.waitForTimeout(1800);
await inspect(desktop, "desktop");
await desktop.screenshot({ path: `${outputDir}/desktop-hero.png` });

if (!(await desktop.locator(".real-app-shot img").isVisible())) {
  errors.push("desktop: hero product workbench is not visible");
}

await desktop.getByRole("link", { name: "工作流", exact: true }).first().click();
await desktop.waitForTimeout(250);
const workflowTop = await desktop.locator("#workflow").evaluate((node) =>
  node.getBoundingClientRect().top,
);
if (workflowTop < 60 || workflowTop > 110) {
  errors.push(`desktop: workflow anchor landed at ${workflowTop}px`);
}
await desktop.locator('[role="tab"]').nth(3).click();
await desktop.waitForTimeout(500);
await desktop.screenshot({ path: `${outputDir}/desktop-workflow.png` });

await desktop.getByRole("link", { name: "成果", exact: true }).first().click();
await desktop.waitForTimeout(400);
const outputActive = await desktop
  .getByRole("link", { name: "成果", exact: true })
  .first()
  .getAttribute("aria-current");
if (outputActive !== "page") {
  errors.push("desktop: scroll-spy did not activate the outputs navigation link");
}
await desktop.screenshot({ path: `${outputDir}/desktop-outputs.png` });

await desktop.locator("#capabilities").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(800);
await desktop.screenshot({ path: `${outputDir}/desktop-capabilities.png` });

await desktop.locator("#feedback").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(500);
await desktop.locator(".feedback-form button[type='submit']").click();
await desktop.waitForTimeout(150);
const feedbackValidation = await desktop.locator(".feedback-status").textContent();
if (!feedbackValidation?.includes("至少填写 5 个字符")) {
  errors.push("desktop: inline feedback validation did not appear");
}
await desktop.screenshot({ path: `${outputDir}/desktop-feedback.png` });

await desktop.locator("#download").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(800);
const fullHash = (await desktop.locator(".download-verification > code").textContent())?.trim();
if (fullHash !== "0F1047D927531523AE4225B1732C4F0705F1C38F4EA7DF926FA27B871D368BE0") {
  errors.push("desktop: download panel does not expose the 0.1.5 SHA256 value");
}
const downloadVersion = (await desktop.locator(".download-spec strong").textContent())?.trim();
if (downloadVersion !== "0.1.5") {
  errors.push(`desktop: download panel shows version ${downloadVersion}`);
}
if (!(await desktop.getByRole("button", { name: /复制哈希|已复制/ }).isVisible())) {
  errors.push("desktop: SHA256 copy action is unavailable");
}
await desktop.screenshot({ path: `${outputDir}/desktop-download.png` });

for (const path of ["/robots.txt", "/sitemap.xml"]) {
  const response = await desktop.request.get(`http://localhost:3000${path}`);
  if (!response.ok()) errors.push(`desktop: ${path} returned ${response.status()}`);
}

const compactDesktop = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await compactDesktop.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await compactDesktop.locator("h1").first().waitFor();
await compactDesktop.waitForTimeout(1200);
await inspect(compactDesktop, "desktop-1280");
await compactDesktop.screenshot({ path: `${outputDir}/desktop-1280-hero.png` });

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
});
await mobile.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await mobile.locator("h1").first().waitFor();
await mobile.waitForTimeout(1600);
await inspect(mobile, "mobile");
await mobile.screenshot({ path: `${outputDir}/mobile-hero.png` });

await mobile.locator("#workflow").scrollIntoViewIfNeeded();
await mobile.waitForTimeout(700);
await mobile.locator('[role="tab"]').nth(2).click();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: `${outputDir}/mobile-workflow.png` });

await mobile.locator("#outputs").scrollIntoViewIfNeeded();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: `${outputDir}/mobile-outputs.png` });

await mobile.locator("#feedback").scrollIntoViewIfNeeded();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: `${outputDir}/mobile-feedback.png` });

await mobile.locator("#download").scrollIntoViewIfNeeded();
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: `${outputDir}/mobile-download.png` });

await mobile.locator(".menu-button").click();
await mobile.waitForTimeout(250);
if (!(await mobile.locator(".main-nav").isVisible())) {
  errors.push("mobile: navigation did not open");
}
await mobile.screenshot({ path: `${outputDir}/mobile-menu.png` });

await mobile.goto("http://localhost:3000/install", { waitUntil: "domcontentloaded" });
await mobile.locator("h1").first().waitFor();
await mobile.waitForTimeout(500);
await inspect(mobile, "mobile-install");
await mobile.screenshot({ path: `${outputDir}/mobile-install.png` });

await browser.close();

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Visual and layout checks passed.");
}
