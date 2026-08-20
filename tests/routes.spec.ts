import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "VYRN" },
  { path: "/shop", heading: "Shop the drop" },
  { path: "/lookbook", heading: "Lookbook" },
  { path: "/brand", heading: "Vision. Youth. Rebellion. New." },
  { path: "/size-guide", heading: "Size Guide" },
  { path: "/contact", heading: "Contact VYRN" }
];

test.describe("VYRN core routes", () => {
  for (const route of routes) {
    test(`${route.path} renders its primary heading`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page.getByRole("heading", { name: route.heading, level: 1 })).toBeVisible();
    });
  }
});

test("shop links to a product detail page with cart-ready controls", async ({ page }) => {
  await page.goto("/shop");
  const main = page.getByRole("main");
  await main.getByRole("link", { name: /Origin Mark Tee/i }).click();
  await expect(page).toHaveURL("/shop/origin-mark-tee");
  await expect(page.getByRole("heading", { name: /Origin Mark Tee/i, level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "Select size M" }).click();
  await expect(page.getByRole("button", { name: "Select size M" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Increase quantity" }).click();
  const quantityGroup = page.getByRole("group", { name: "Quantity" });
  await expect(quantityGroup.getByText("2", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Prepare checkout/i }).click();
  await expect(page.getByText("Origin Mark Tee in M is ready for checkout integration.")).toBeVisible();
});

test("newsletter validates email before confirmation", async ({ page }) => {
  await page.goto("/contact");
  const main = page.getByRole("main");
  await main.getByRole("textbox", { name: "Email address" }).fill("not-an-email");
  await main.getByRole("button", { name: "Join newsletter" }).click();
  await expect(main.getByText("Enter a valid email address.")).toBeVisible();
  await main.getByRole("textbox", { name: "Email address" }).fill("drop@vyrn.local");
  await main.getByRole("button", { name: "Join newsletter" }).click();
  await expect(main.getByText("You're on the list.")).toBeVisible();
  await expect(main.getByText("Enter a valid email address.")).toBeHidden();
});

test("mobile menu exposes navigation links", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chrome", "Mobile nav is covered by the Pixel 7 project.");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();
  await expect(page.getByRole("button", { name: "Close navigation" })).toBeVisible();
  const expectedMobileLinks = [
    { name: "Home", href: "/" },
    { name: "Brand", href: "/brand" },
    { name: "Shop", href: "/shop" },
    { name: "Lookbook", href: "/lookbook" },
    { name: "Size Guide", href: "/size-guide" },
    { name: "Contact", href: "/contact" }
  ];

  for (const link of expectedMobileLinks) {
    const navLink = mobileNav.getByRole("link", { name: link.name });
    await expect(navLink).toBeVisible();
    await expect(navLink).toHaveAttribute("href", link.href);
  }
});
