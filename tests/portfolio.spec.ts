import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("renders all sections, metadata, and responsive layout", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Paluvadi Ram Sai Jeevan/);
  await expect(page.locator("h1")).toContainText("Turning data into");
  for (const id of [
    "about",
    "skills",
    "projects",
    "education",
    "internships",
    "certifications",
    "resume",
    "contact",
  ])
    await expect(page.locator(`#${id}`)).toBeAttached();
  await expect(page.locator(".project-card")).toHaveCount(4);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Data Science/,
  );
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
  await expect(page.locator(".hero-art canvas")).toBeVisible();
  await page.screenshot({
    path: `test-results/${test.info().project.name}-full.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("filters projects and opens accessible details", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Machine Learning", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page
    .getByRole("button", { name: "View Engine Predictive Maintenance details" })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", {
      name: "Engine Predictive Maintenance",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    dialog.getByText("Details to be added", { exact: true }),
  ).toHaveCount(4);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "View Engine Predictive Maintenance details",
    }),
  ).toBeFocused();
  await page.getByRole("button", { name: /All projects/ }).click();
  await expect(page.locator(".project-card")).toHaveCount(4);
});

test("copies a contact draft without claiming it was sent", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByLabel("Your name", { exact: true }).fill("Test Visitor");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("visitor@example.com");
  await page
    .getByLabel("Your message", { exact: true })
    .fill("I would like to discuss your project.");
  await page.getByRole("button", { name: "Copy message" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Message copied" }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "I would like to discuss your project.",
  );
});

test("downloads and views the actual resume PDF", async ({ page }) => {
  await page.goto("/");
  const resumeLinks = page.locator('a[href="/resume.pdf"]');
  await expect(resumeLinks).toHaveCount(5);
  await expect(page.locator('a[href="/resume-template.txt"]')).toHaveCount(0);
  const downloadPromise = page.waitForEvent("download");
  await page
    .locator("#home")
    .getByRole("link", { name: "Download Resume", exact: true })
    .click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(
    "Paluvadi-Ram-Sai-Jeevan-Resume.pdf",
  );
  const response = await page.request.get("/resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  const viewLink = page.locator("#home").getByRole("link", {
    name: "View Resume (opens PDF in a new tab)",
    exact: true,
  });
  await expect(viewLink).toHaveAttribute("target", "_blank");
  await expect(viewLink).toHaveAttribute("rel", "noopener noreferrer");
  await expect(viewLink).not.toHaveAttribute("download");
});

test("supports reduced motion and accessible content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".static-globe")).toBeVisible();
  await expect(page.locator(".hero-art canvas")).toHaveCount(0);
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("navigation and animation controls work", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const toggle = page.getByRole("button", { name: "Open navigation" });
    await toggle.click();
    await expect(
      page.getByRole("button", { name: "Close navigation" }),
    ).toHaveAttribute("aria-expanded", "true");
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/#projects$/);
  } else {
    await page.getByRole("button", { name: "Pause globe animation" }).click();
    await expect(
      page.getByRole("button", { name: "Play globe animation" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Play globe animation" }).click();
    await expect(
      page.getByRole("button", { name: "Pause globe animation" }),
    ).toBeVisible();
  }
});

test("project dialog passes automated accessibility checks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "View Smart Expense Forecasting details" })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("layout remains within narrow, tablet, and laptop viewports", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
      `Overflow at ${width}px`,
    ).toBe(true);
  }
});

test("keeps the portfolio usable when WebGL is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(
      HTMLCanvasElement.prototype.getContext,
      {
        apply(target, receiver, args) {
          if (String(args[0]).includes("webgl")) return null;
          return Reflect.apply(target, receiver, args);
        },
      },
    );
  });
  await page.goto("/");
  await expect(page.locator(".static-globe")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Pause globe animation" }),
  ).toHaveCount(0);
  await expect(page.locator(".visual-bottom")).toContainText(
    "A NETWORK OF POSSIBILITIES",
  );
  await page
    .getByRole("button", { name: "Data Analytics", exact: true })
    .click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await expect(page.locator(".project-card")).toContainText(
    "Smart Expense Forecasting",
  );
});

test("falls back gracefully if the graphics context is lost", async ({
  page,
}) => {
  await page.goto("/");
  const canvas = page.locator(".hero-art canvas");
  await expect(canvas).toBeVisible();
  await canvas.evaluate((element) => {
    element.dispatchEvent(new Event("webglcontextlost"));
  });
  await expect(page.locator(".static-globe")).toBeVisible();
  await expect(canvas).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Pause globe animation" }),
  ).toHaveCount(0);
  await expect(page.locator(".visual-bottom")).toContainText(
    "A NETWORK OF POSSIBILITIES",
  );
});
