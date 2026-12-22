import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const baseUrl = process.env.APP_URL ?? "http://localhost:5173";
const screenshotDirectory = path.join(projectDirectory, "docs", "screenshots");
const siteData = JSON.parse(
    await readFile(path.join(projectDirectory, "src", "data", "siteData.json"), "utf8"),
);

const flattenNavigation = (items) =>
    items.flatMap((item) => [item, ...flattenNavigation(item.children ?? [])]);

const routes = flattenNavigation(siteData.navigation).filter((item) => item.id !== "home");
const browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL ?? "msedge",
    headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const browserErrors = [];

page.on("pageerror", (error) => browserErrors.push(error.message));

const capture = async (relativePath, options = {}) => {
    const screenshotPath = path.join(projectDirectory, relativePath);
    await mkdir(path.dirname(screenshotPath), { recursive: true });
    await page.screenshot({ path: screenshotPath, fullPage: true, ...options });
};

try {
    await page.goto(`${baseUrl}/home`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Build clear interfaces, one decision at a time." }).waitFor();

    for (const route of routes) {
        const response = await page.goto(new URL(route.path, baseUrl).href, {
            waitUntil: "domcontentloaded",
        });
        if (!response?.ok()) throw new Error(`${route.path} returned ${response?.status() ?? "no response"}.`);

        const heading = page.getByRole("heading", { level: 1 }).first();
        await heading.waitFor();
        const headingText = (await heading.innerText()).trim();
        if (headingText.toLowerCase().includes("page not found")) {
            throw new Error(`${route.path} rendered the Not Found page.`);
        }

        if (!route.children) {
            const lessonText = await page.locator("body").innerText();
            if (lessonText.includes("This page explains what it is for, how to choose it")) {
                throw new Error(`${route.path} is missing its lesson-specific explanation.`);
            }
            if (lessonText.includes("Start with the smallest useful example.")) {
                throw new Error(`${route.path} is missing its lesson-specific code example.`);
            }
        }

        const isComponentDetail = route.path.startsWith("/components/") && !route.children;
        if (isComponentDetail) {
            await page.waitForTimeout(120);
            const missingPreview = await page
                .getByText("No interactive preview is configured for this lesson yet.", { exact: true })
                .count();
            if (missingPreview > 0) {
                throw new Error(`${route.path} has no interactive component example.`);
            }
        }
    }

    await page.goto(`${baseUrl}/components/data-display/empty`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Clear filters" }).click();
    await page.getByText("Website refresh", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/data-display/tour`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Create a project" }).click();
    await page.getByText("This button starts a new project in your workspace.", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/feedback/message`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Save project" }).click();
    await page.getByText("Project saved", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/feedback/notification`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Invite teammate" }).click();
    await page.getByText("Invitation sent", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/feedback/modal`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Preview details" }).click();
    await page.getByText("Project preview", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Close" }).click();

    await page.goto(`${baseUrl}/components/feedback/drawer`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Open project details" }).click();
    await page.getByText("Project details", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Close" }).click();

    await page.goto(`${baseUrl}/components/navigation/dropdown`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Project actions" }).click();
    await page.getByRole("menuitem", { name: "Rename project" }).click();
    await page.getByText("Rename selected", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/other/app`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Save with App" }).click();
    await page.getByText("Project saved with App context", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/components/other/util`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Validate project name" }).click();
    await page.getByText("Project name is ready to save", { exact: true }).waitFor();

    await page.goto(`${baseUrl}/home`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { level: 1 }).waitFor();
    await capture("screenshot.png");
    await page.setViewportSize({ width: 1200, height: 630 });
    await capture("public/preview.png", { fullPage: false });
    await page.setViewportSize({ width: 1440, height: 1100 });
    await capture("docs/screenshots/home.png");

    await page.goto(`${baseUrl}/foundations/colors`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "Colors" }).waitFor();
    await capture("docs/screenshots/foundations-colors.png");

    await page.goto(`${baseUrl}/components/general/button`, { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Save changes" }).waitFor();
    await capture("docs/screenshots/component-button.png");

    await page.goto(`${baseUrl}/theming/dynamic-theme-switcher`, { waitUntil: "domcontentloaded" });
    await page.getByLabel("Choose appearance theme").selectOption("high-contrast");
    await page.waitForFunction(() => document.documentElement.dataset.theme === "high-contrast");
    await capture("docs/screenshots/theme-switcher.png");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.documentElement.dataset.theme === "high-contrast");

    await page.goto(`${baseUrl}/pro-components/pro-table`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "ProTable" }).waitFor();
    await page.getByRole("cell", { name: "Website refresh" }).waitFor();
    await page.getByText("Total 2 projects").waitFor();
    await capture("docs/screenshots/pro-table.png");

    await page.getByLabel("Choose appearance theme").selectOption("light");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/home`, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { level: 1 }).waitFor();
    await capture("docs/screenshots/mobile-home.png");

    if (browserErrors.length > 0) {
        throw new Error(`Browser page errors:\n${browserErrors.join("\n")}`);
    }

    console.log(`Verified ${routes.length + 1} routes and saved six screenshots plus public/preview.png.`);
} finally {
    await browser.close();
}
