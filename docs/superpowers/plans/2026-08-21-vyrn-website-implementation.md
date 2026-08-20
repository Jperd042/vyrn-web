# VYRN Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a multi-page Next.js + Tailwind website for VYRN with a cinematic homepage, shop/product UI, lookbook, brand story, size guide, and contact/newsletter surfaces.

**Architecture:** Use the Next.js App Router with static local data for products and size guides. Keep ecommerce-shaped product and cart UI boundaries in local components so Shopify, Stripe, or a custom checkout can replace the static layer without rebuilding pages.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, lucide-react, Playwright, local VYRN assets copied into `public/images/vyrn`.

---

## Scope Check

The approved spec is one cohesive website with related pages and shared UI. It does not need to be split into separate implementation plans.

## File Structure

- `package.json` - scripts and dependencies.
- `tsconfig.json` - strict TypeScript and `@/*` alias.
- `next.config.ts` - Next.js image config.
- `postcss.config.mjs` - Tailwind/PostCSS wiring.
- `tailwind.config.ts` - VYRN color tokens and content paths.
- `.gitignore` - dependency, build, env, and test artifact ignores.
- `playwright.config.ts` - browser test config with local dev server.
- `tests/routes.spec.ts` - route, mobile nav, newsletter, and product UI acceptance tests.
- `public/images/vyrn/*` - copied brand assets.
- `src/app/layout.tsx` - root metadata, header, footer.
- `src/app/globals.css` - Tailwind layers and shared CSS utilities.
- `src/app/page.tsx` - cinematic homepage.
- `src/app/shop/page.tsx` - product grid.
- `src/app/shop/[slug]/page.tsx` - product detail route.
- `src/app/lookbook/page.tsx` - editorial gallery.
- `src/app/brand/page.tsx` - VYRN story.
- `src/app/size-guide/page.tsx` - measurement tables.
- `src/app/contact/page.tsx` - contact and newsletter.
- `src/app/not-found.tsx` - branded 404.
- `src/components/header.tsx` - responsive nav and icon actions.
- `src/components/footer.tsx` - footer links and newsletter.
- `src/components/newsletter-form.tsx` - email validation and confirmation state.
- `src/components/product-card.tsx` - reusable shop cards.
- `src/components/product-buy-panel.tsx` - size, quantity, and checkout-prep state.
- `src/components/size-guide-table.tsx` - accessible measurement table.
- `src/lib/navigation.ts` - shared links.
- `src/lib/products.ts` - typed product data and helpers.
- `src/lib/size-guides.ts` - typed size guide data.

## Task 1: Project Shell, Dependencies, And Assets

**Files:**
- Create: `D:\VYRN Clothing\VYRN_Web\package.json`
- Create: `D:\VYRN Clothing\VYRN_Web\tsconfig.json`
- Create: `D:\VYRN Clothing\VYRN_Web\next.config.ts`
- Create: `D:\VYRN Clothing\VYRN_Web\postcss.config.mjs`
- Create: `D:\VYRN Clothing\VYRN_Web\tailwind.config.ts`
- Create: `D:\VYRN Clothing\VYRN_Web\.gitignore`
- Create directory: `D:\VYRN Clothing\VYRN_Web\public\images\vyrn`

- [ ] **Step 1: Initialize git**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
git init
```

Expected: `Initialized empty Git repository` or `Reinitialized existing Git repository`.

- [ ] **Step 2: Create `package.json`**

Create `D:\VYRN Clothing\VYRN_Web\package.json`:

```json
{
  "name": "vyrn-web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --hostname 127.0.0.1",
    "build": "next build",
    "start": "next start --hostname 127.0.0.1",
    "typecheck": "tsc --noEmit",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "lucide-react": "latest",
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "@playwright/test": "latest",
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "autoprefixer": "latest",
    "postcss": "latest",
    "tailwindcss": "^3.4.0",
    "typescript": "latest"
  }
}
```

- [ ] **Step 3: Create framework config**

Create `D:\VYRN Clothing\VYRN_Web\tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `D:\VYRN Clothing\VYRN_Web\next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
```

Create `D:\VYRN Clothing\VYRN_Web\postcss.config.mjs`:

```js
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

export default config;
```

Create `D:\VYRN Clothing\VYRN_Web\tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        smoke: "#101113",
        steel: "#9fb7c5",
        bone: "#f4f1ea",
        ash: "#b7b9bc"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        metal: "0 22px 70px rgba(159, 183, 197, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
```

Create `D:\VYRN Clothing\VYRN_Web\.gitignore`:

```gitignore
node_modules
.next
out
dist
.env
.env*.local
playwright-report
test-results
.DS_Store
Thumbs.db
```

- [ ] **Step 4: Copy VYRN assets**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn'
Copy-Item -LiteralPath 'D:\VYRN Clothing\Background.png' -Destination 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn\background.png' -Force
Copy-Item -LiteralPath 'D:\VYRN Clothing\Model1.png' -Destination 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn\model-1.png' -Force
Copy-Item -LiteralPath 'D:\VYRN Clothing\Model2.png' -Destination 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn\model-2.png' -Force
Copy-Item -LiteralPath 'D:\VYRN Clothing\Sample1.png' -Destination 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn\sample-logo.png' -Force
Copy-Item -LiteralPath 'D:\VYRN Clothing\775166128_1371048771207709_1419288555350994425_n.jpg' -Destination 'D:\VYRN Clothing\VYRN_Web\public\images\vyrn\brand-board.jpg' -Force
```

Expected: five image files exist in `D:\VYRN Clothing\VYRN_Web\public\images\vyrn`.

- [ ] **Step 5: Install dependencies**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm install
```

Expected: `node_modules` and `package-lock.json` exist.

- [ ] **Step 6: Commit shell**

Run:

```powershell
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs tailwind.config.ts .gitignore public/images/vyrn docs/superpowers/specs/2026-08-21-vyrn-website-design.md
git commit -m "chore: initialize VYRN web project"
```

Expected: commit succeeds.

## Task 2: Acceptance Tests First

**Files:**
- Create: `D:\VYRN Clothing\VYRN_Web\playwright.config.ts`
- Create: `D:\VYRN Clothing\VYRN_Web\tests\routes.spec.ts`

- [ ] **Step 1: Add Playwright config**

Create `D:\VYRN Clothing\VYRN_Web\playwright.config.ts`:

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "html",
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry"
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] } }
  ]
});
```

- [ ] **Step 2: Add route and interaction tests**

Create `D:\VYRN Clothing\VYRN_Web\tests\routes.spec.ts`:

```ts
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
  await page.getByRole("link", { name: /Origin Mark Tee/i }).first().click();
  await expect(page.getByRole("heading", { name: /Origin Mark Tee/i, level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Select size M" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Increase quantity" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Prepare checkout/i })).toBeVisible();
});

test("newsletter validates email before confirmation", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("textbox", { name: "Email address" }).fill("not-an-email");
  await page.getByRole("button", { name: "Join newsletter" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.getByRole("textbox", { name: "Email address" }).fill("drop@vyrn.local");
  await page.getByRole("button", { name: "Join newsletter" }).click();
  await expect(page.getByText("You're on the list.")).toBeVisible();
});

test("mobile menu exposes navigation links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("link", { name: "Shop" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Size Guide" })).toBeVisible();
});
```

- [ ] **Step 3: Run failing tests**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm run test:e2e
```

Expected: FAIL because routes and components have not been created.

- [ ] **Step 4: Commit tests**

Run:

```powershell
git add playwright.config.ts tests/routes.spec.ts
git commit -m "test: define VYRN storefront acceptance coverage"
```

Expected: commit succeeds.

## Task 3: Local Data Model

**Files:**
- Create: `D:\VYRN Clothing\VYRN_Web\src\lib\navigation.ts`
- Create: `D:\VYRN Clothing\VYRN_Web\src\lib\products.ts`
- Create: `D:\VYRN Clothing\VYRN_Web\src\lib\size-guides.ts`

- [ ] **Step 1: Add navigation data**

Create `D:\VYRN Clothing\VYRN_Web\src\lib\navigation.ts`:

```ts
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/brand", label: "Brand" },
  { href: "/shop", label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/contact", label: "Contact" }
] as const;
```

- [ ] **Step 2: Add product data**

Create `D:\VYRN Clothing\VYRN_Web\src\lib\products.ts`:

```ts
export type ProductStatus = "available" | "preview" | "sold-out";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  currency: "PHP";
  status: ProductStatus;
  description: string;
  images: ProductImage[];
  sizes: string[];
  fit: string;
  care: string[];
  category: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "vyrn-origin-mark-tee",
    slug: "origin-mark-tee",
    name: "Origin Mark Tee",
    price: 1299,
    currency: "PHP",
    status: "preview",
    description: "A heavyweight black tee carrying the VYRN mark across the back and chest. Built around Vision, Youth, Rebellion, New.",
    images: [
      { src: "/images/vyrn/model-1.png", alt: "Model wearing the black VYRN Origin Mark Tee from the back" },
      { src: "/images/vyrn/model-2.png", alt: "Two models wearing the black VYRN Origin Mark Tee" },
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN brand board showing logo, tee, tag, and packaging" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Boxy streetwear fit",
    care: ["Cold wash inside out", "Hang dry only", "Do not dry clean", "Do not iron over print"],
    category: "Tees",
    featured: true
  },
  {
    id: "vyrn-silver-sigil-tee",
    slug: "silver-sigil-tee",
    name: "Silver Sigil Tee",
    price: 1299,
    currency: "PHP",
    status: "preview",
    description: "A monochrome tee concept focused on the sharp silver VYRN sigil and minimal front mark.",
    images: [
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN tee and packaging brand board" },
      { src: "/images/vyrn/sample-logo.png", alt: "Silver VYRN logo breakdown on black" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular relaxed fit",
    care: ["Cold wash inside out", "Hang dry only", "Do not bleach", "Steam gently away from print"],
    category: "Tees",
    featured: true
  },
  {
    id: "vyrn-archive-tote",
    slug: "archive-tote",
    name: "Archive Tote",
    price: 899,
    currency: "PHP",
    status: "preview",
    description: "A black carry piece using the VYRN mark and launch packaging language from the first brand board.",
    images: [
      { src: "/images/vyrn/brand-board.jpg", alt: "VYRN tote and packaging detail in black and silver" },
      { src: "/images/vyrn/background.png", alt: "VYRN graphic background with silver marks" }
    ],
    sizes: ["OS"],
    fit: "One size",
    care: ["Spot clean with damp cloth", "Air dry flat", "Do not machine wash"],
    category: "Accessories",
    featured: false
  }
];

export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(product: Product) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0
  }).format(product.price);
}
```

- [ ] **Step 3: Add size guide data**

Create `D:\VYRN Clothing\VYRN_Web\src\lib\size-guides.ts`:

```ts
export type SizeGuide = {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
};

export const sizeGuides: SizeGuide[] = [
  {
    title: "Regular Tee",
    description: "Relaxed everyday tee measurements in inches.",
    columns: ["Size", "Length", "Width"],
    rows: [
      ["S", "27", "20"],
      ["M", "28", "21"],
      ["L", "29", "22"],
      ["XL", "30", "23"],
      ["XXL", "31", "24"]
    ]
  },
  {
    title: "Box Fit Tee",
    description: "Shorter body, wider frame, and dropped shoulder measurements in inches.",
    columns: ["Size", "Length", "Width", "Shoulder", "Sleeve"],
    rows: [
      ["S", "26.5", "21", "18.5", "8.5"],
      ["M", "27.5", "22", "19.5", "9"],
      ["L", "28.5", "23", "20.5", "9.5"],
      ["XL", "29.5", "24", "21.5", "10"]
    ]
  },
  {
    title: "Long Sleeve",
    description: "Long-sleeve top measurements in inches.",
    columns: ["Size", "Length", "Width", "Sleeve Length"],
    rows: [
      ["S", "26.5", "20", "23"],
      ["M", "27.5", "21", "23.5"],
      ["L", "28.5", "22", "24"],
      ["XL", "29.5", "23", "24.5"]
    ]
  }
];

export const sizeGuideNotes = [
  "Measurements are taken on a flat garment.",
  "Allow a half-inch tolerance due to fabric and production movement.",
  "Wash inside out and hang dry to preserve print quality."
];
```

- [ ] **Step 4: Commit data**

Run:

```powershell
git add src/lib/navigation.ts src/lib/products.ts src/lib/size-guides.ts
git commit -m "feat: add VYRN storefront data model"
```

Expected: commit succeeds.

## Task 4: Shared Layout, Styling, And Components

**Files:**
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\layout.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\globals.css`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\header.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\footer.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\newsletter-form.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\product-card.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\product-buy-panel.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\components\size-guide-table.tsx`

- [ ] **Step 1: Create root layout and global styles**

Create `D:\VYRN Clothing\VYRN_Web\src\app\layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "VYRN | Vision Youth Rebellion New",
  description: "Official VYRN clothing website for drops, lookbook, size guide, and brand story."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

Create `D:\VYRN Clothing\VYRN_Web\src\app\globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
  background: #050505;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  background: #050505;
  color: #f4f1ea;
  font-family: Arial, Helvetica, sans-serif;
}

::selection {
  background: #9fb7c5;
  color: #050505;
}

img {
  max-width: 100%;
}

.focus-ring {
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel;
}

.vyrn-container {
  @apply mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8;
}

.metal-text {
  background: linear-gradient(120deg, #ffffff 0%, #9fb7c5 42%, #f4f1ea 60%, #74777b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

- [ ] **Step 2: Create header, footer, newsletter, product card, buy panel, and size table**

Create these components with the exact responsibilities below:

```tsx
// src/components/header.tsx
// Client component. Imports Menu, Search, ShoppingBag, UserRound, X from lucide-react.
// Renders fixed black navigation, VYRN logo link, desktop nav links from navLinks,
// account/search/cart icon buttons with aria-label values, and a mobile menu button
// whose aria-label is "Open navigation" when closed and "Close navigation" when open.
```

```tsx
// src/components/newsletter-form.tsx
// Client component. Owns email and message state. Uses /^\S+@\S+\.\S+$/ validation.
// Invalid submit renders "Enter a valid email address."
// Valid submit renders "You're on the list." and clears the input.
// The input label is "Email address"; submit button aria-label is "Join newsletter".
```

```tsx
// src/components/footer.tsx
// Server component. Renders VYRN mark, brand copy, navLinks, reserved policy text,
// and NewsletterForm. Keep footer background smoke and border-top white/10.
```

```tsx
// src/components/product-card.tsx
// Server component accepting { product: Product }.
// Links to `/shop/${product.slug}` and renders the primary image, status badge,
// uppercase product name, and formatted PHP price using formatPrice(product).
```

```tsx
// src/components/product-buy-panel.tsx
// Client component accepting { product: Product }.
// Owns size, quantity, and message state.
// Renders size buttons with aria-label `Select size ${option}`.
// Renders quantity buttons with aria-label "Decrease quantity" and "Increase quantity".
// Renders button text "Prepare checkout".
// On click, renders `${product.name} in ${size} is ready for checkout integration.`
// Also renders "Live payment processing is not enabled in this preview build."
```

```tsx
// src/components/size-guide-table.tsx
// Server component accepting { guide: SizeGuide }.
// Renders title, description, and a horizontally scrollable table.
// Table headers come from guide.columns and rows come from guide.rows.
```

- [ ] **Step 3: Run typecheck after shared files**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm run typecheck
```

Expected: FAIL only if route files are still missing.

- [ ] **Step 4: Commit shared UI foundation**

Run:

```powershell
git add src/app/layout.tsx src/app/globals.css src/components
git commit -m "feat: add VYRN layout and shared components"
```

Expected: commit succeeds.

## Task 5: Pages And Routes

**Files:**
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\shop\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\shop\[slug]\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\lookbook\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\brand\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\size-guide\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\contact\page.tsx`
- Create: `D:\VYRN Clothing\VYRN_Web\src\app\not-found.tsx`

- [ ] **Step 1: Create homepage**

Create `src/app/page.tsx` with:

```tsx
// Imports Image, Link, ProductCard, and featuredProducts.
// Hero: min-h-[88vh], background image /images/vyrn/background.png, h1 "VYRN",
// eyebrow "Vision / Youth / Rebellion / New", CTAs to /shop and /lookbook.
// Featured section: bg-bone, h2 "First Drop", ProductCard grid for featuredProducts.
// Lookbook preview: dark section, h2 "Built in the dark. Seen in silver.",
// model-1.png and model-2.png displayed as editorial images.
```

- [ ] **Step 2: Create shop page**

Create `src/app/shop/page.tsx` with:

```tsx
// Imports ProductCard and products.
// Renders h1 "Shop the drop".
// Renders a responsive grid of ProductCard items.
// If products.length is 0, renders "Collection is being prepared."
```

- [ ] **Step 3: Create product detail page**

Create `src/app/shop/[slug]/page.tsx` with:

```tsx
// Imports Image, notFound, ProductBuyPanel, getProductBySlug, and products.
// generateStaticParams returns products.map((product) => ({ slug: product.slug })).
// Page accepts params, resolves slug, calls getProductBySlug(slug), and calls notFound()
// for unknown slugs.
// Renders image gallery, h1 product.name, product.fit, product.description,
// ProductBuyPanel, and care list.
```

- [ ] **Step 4: Create support pages**

Create `src/app/lookbook/page.tsx` with:

```tsx
// Renders h1 "Lookbook" and a responsive editorial grid using model-1.png,
// model-2.png, brand-board.jpg, and sample-logo.png.
```

Create `src/app/brand/page.tsx` with:

```tsx
// Renders h1 "Vision. Youth. Rebellion. New."
// Renders intro copy and four value cards: Vision, Youth, Rebellion, New.
```

Create `src/app/size-guide/page.tsx` with:

```tsx
// Imports SizeGuideTable, sizeGuides, and sizeGuideNotes.
// Renders h1 "Size Guide", maps all sizeGuides, and lists all notes.
```

Create `src/app/contact/page.tsx` with:

```tsx
// Imports Mail, Instagram, and NewsletterForm.
// Renders h1 "Contact VYRN", email link hello@vyrn.local, Instagram link,
// and NewsletterForm.
```

Create `src/app/not-found.tsx` with:

```tsx
// Renders 404 page with h1 "Signal not found" and link back to /shop.
```

- [ ] **Step 5: Run typecheck**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm run typecheck
```

Expected: PASS.

- [ ] **Step 6: Run Playwright tests**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npx playwright install chromium
npm run test:e2e
```

Expected: PASS for desktop and mobile Chrome projects.

- [ ] **Step 7: Commit routes**

Run:

```powershell
git add src/app/page.tsx src/app/shop src/app/lookbook src/app/brand src/app/size-guide src/app/contact src/app/not-found.tsx
git commit -m "feat: build VYRN storefront routes"
```

Expected: commit succeeds.

## Task 6: Build Verification And Local Preview

**Files:**
- Modify files from Tasks 1-5 only when verification reveals a concrete issue.

- [ ] **Step 1: Run production build**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm run build
```

Expected: PASS and generated routes include `/`, `/shop`, `/shop/[slug]`, `/lookbook`, `/brand`, `/size-guide`, and `/contact`.

- [ ] **Step 2: Start local dev server**

Run:

```powershell
Set-Location 'D:\VYRN Clothing\VYRN_Web'
npm run dev
```

Expected: server listens at `http://127.0.0.1:3000`. If port 3000 is busy, use `npm run dev -- --port 3001`.

- [ ] **Step 3: Inspect desktop and mobile routes**

Open and inspect:

```text
http://127.0.0.1:3000/
http://127.0.0.1:3000/shop
http://127.0.0.1:3000/shop/origin-mark-tee
http://127.0.0.1:3000/lookbook
http://127.0.0.1:3000/brand
http://127.0.0.1:3000/size-guide
http://127.0.0.1:3000/contact
```

Expected: no overlapping text, no broken images, mobile nav opens, tables scroll horizontally on narrow screens, and the hero shows VYRN as the first-viewport signal.

- [ ] **Step 4: Commit verification fixes or confirm clean state**

If files changed:

```powershell
git add src package.json package-lock.json playwright.config.ts tests public/images/vyrn
git commit -m "fix: polish VYRN storefront verification issues"
```

If files did not change:

```powershell
git status --short
```

Expected: clean worktree or only ignored local artifacts.

## Self-Review

Spec coverage:

- Multi-page storefront: Task 5 covers `/`, `/shop`, `/shop/[slug]`, `/lookbook`, `/brand`, `/size-guide`, `/contact`.
- User assets: Task 1 copies all five supplied VYRN images into `public/images/vyrn`.
- Dark, sharp, monochrome visual direction: Task 1 theme and Task 4 global CSS define black, white, steel, and silver styling; Task 5 uses imagery as the primary atmosphere.
- Ecommerce-ready product model: Task 3 defines typed product objects and helpers; Task 4 product buy panel creates size and quantity state without live payment.
- Error and empty states: Task 5 adds `not-found.tsx`, shop empty state, and newsletter validation.
- Responsive/accessibility requirements: Task 2 tests mobile nav; Task 4 adds labels and focus rings; Task 6 requires desktop/mobile inspection.
- Verification: Task 5 runs typecheck and Playwright; Task 6 runs production build and local preview checks.

Red-flag scan:

- The plan contains no unresolved marker strings.
- The plan contains no unfinished work markers.
- The plan contains no incomplete file lists.
- The plan explicitly defers live checkout and payment processing from v1.

Type consistency:

- `Product`, `ProductImage`, `ProductStatus`, `formatPrice`, `getProductBySlug`, `products`, and `featuredProducts` are defined in Task 3 before use.
- `SizeGuide`, `sizeGuides`, and `sizeGuideNotes` are defined in Task 3 before use.
- Component imports in Task 5 match component paths created in Task 4.
- Playwright selectors match headings, button labels, and link text defined in Tasks 4-5.
