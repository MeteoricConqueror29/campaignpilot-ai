/**
 * Browser E2E: project studio → generate campaign → verify output.
 * Run: cd frontend && node ../scripts/e2e-ui.mjs
 */
import { chromium } from "playwright";

const BASE = process.env.FRONTEND_URL || "http://127.0.0.1:3000";
const project = {
  id: "e2e-test-project",
  name: "SkyWings E2E",
  brand: "SkyWings",
  description: "E2E test project",
  createdAt: new Date().toISOString(),
};

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

await page.goto(`${BASE}/login`);
await page.evaluate((p) => {
  localStorage.setItem("campaignpilot_user_email", "e2e@test.com");
  localStorage.setItem("campaignpilot_projects", JSON.stringify([p]));
}, project);

await page.goto(`${BASE}/project/${project.id}`);
await page.waitForSelector("text=Campaign brief");

await page.selectOption("#campaign-type", { label: "Seasonal Sale" });
await page.fill("#audience", "Young professionals");
await page.selectOption("#tone", { label: "Bold" });
await page.fill("#offer", "30% off flights");

console.log("Clicking Generate Campaign…");
await page.click('button:has-text("Generate Campaign")');

await page.waitForSelector("text=Generated content", { timeout: 120_000 });
const title = await page.locator("h2").first().textContent();
console.log("Rendered campaign title:", title?.trim());

await page.screenshot({
  path: "/media/krnlreaper/Drive/projects/campaignpilot-ai/scripts/e2e-campaign-output.png",
  fullPage: true,
});
console.log("Screenshot saved: scripts/e2e-campaign-output.png");

await browser.close();
console.log("UI E2E OK");
