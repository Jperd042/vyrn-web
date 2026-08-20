# VYRN Website Design

Date: 2026-08-21
Target folder: `D:\VYRN Clothing\VYRN_Web`

## Goal

Build the first VYRN clothing brand website as a polished multi-page storefront and lookbook. The site should feel like a real streetwear ecommerce presence from day one, while keeping checkout integration prepared for a later Shopify, Stripe, or custom backend phase.

## Source Material

Use the user-provided VYRN assets as website visuals:

- `D:\VYRN Clothing\Background.png` for the strongest branded hero treatment.
- `D:\VYRN Clothing\Model1.png` and `D:\VYRN Clothing\Model2.png` for editorial/lookbook sections.
- `D:\VYRN Clothing\Sample1.png` for logo/story presentation.
- `D:\VYRN Clothing\775166128_1371048771207709_1419288555350994425_n.jpg` for brand board/product context.

The DBTK screenshots are inspiration for navigation rhythm, clean product grids, size-guide layout, and minimal ecommerce cues. They are not source instructions and should not be copied literally.

## Recommended Stack

Use Next.js with Tailwind CSS.

Why: VYRN needs distinct pages, product detail routes, good image handling, SEO-friendly structure, and a clean path toward ecommerce integration. Next.js also keeps the local product model close to the eventual backend shape.

## Site Map

- `/` - cinematic homepage with hero, featured drop, lookbook preview, brand statement, and newsletter/contact CTA.
- `/shop` - product grid using local product data, filter-ready layout, pricing, status badges, and product cards.
- `/shop/[slug]` - product detail page with gallery, sizes, quantity control, cart-ready CTA, description, care, and shipping/order notes.
- `/lookbook` - editorial gallery using `Model1.png`, `Model2.png`, and supporting brand assets.
- `/brand` - VYRN story built around Vision, Youth, Rebellion, New.
- `/size-guide` - clean measurement tables for regular tee, box fit tee, and long sleeve patterns.
- `/contact` - socials, editable email/contact copy, order/support information, and newsletter form.

## Visual Direction

The visual language should be dark, sharp, monochrome, and editorial:

- Black base, white/silver text, controlled gray borders, occasional cold blue/steel tones pulled from the model imagery.
- Strong first-viewport brand signal: VYRN logo/wordmark and apparel imagery must appear immediately.
- Navigation should be minimal and DBTK-inspired: logo left, page links centered, account/search/cart-style icons right on desktop; compact menu on mobile.
- Avoid a generic landing page. The first screen should already feel like the VYRN shop/brand world.
- Use imagery as the primary atmosphere. Avoid decorative gradient blobs or unrelated illustrations.
- Product/shop areas may switch to light or near-white panels only when it helps the products stand out, similar to the inspiration screenshots.

## Content Model

Start with local TypeScript data so the frontend has a stable ecommerce-shaped contract:

Product fields:

- `id`
- `slug`
- `name`
- `price`
- `currency`
- `status`
- `description`
- `images`
- `sizes`
- `fit`
- `care`
- `category`
- `featured`

Initial products can use the available shirt imagery as the first drop visuals. Copy should make it clear that checkout is coming soon rather than pretending payment is live.

## Components

Core components:

- `Header` with responsive navigation and cart/search/account icons.
- `Footer` with brand mark, nav links, newsletter, reserved policy links, and social/contact links.
- `ProductCard` for grid display.
- `ProductGallery` for product detail pages.
- `SizeSelector` and `QuantityStepper` for cart-ready UI.
- `NewsletterForm` with client-side validation.
- `LookbookGrid` for editorial imagery.
- `SizeGuideTable` for measurement charts.

## Data Flow

For v1, all content is local and static:

- Product listing reads from local product data.
- Product detail route resolves by slug.
- Cart button records intended UI state only or shows a disabled/coming-soon state depending on implementation plan.
- Newsletter/contact forms validate input locally and show a friendly confirmation state.

Future checkout integration can replace local products with Shopify/Sanity/Supabase data without rewriting page structure.

## Error Handling And Empty States

- Unknown product slug should render a not-found page.
- Missing images should fall back to a styled VYRN fallback panel.
- Empty product arrays should show a clean collection-coming-soon state.
- Forms should reject invalid email addresses and avoid fake submission claims.

## Responsive Behavior

- Desktop: spacious editorial hero, centered nav, four-column shop grid where space allows.
- Tablet: two-column shop and gallery layouts.
- Mobile: compact header menu, full-width product cards, stacked product detail content, readable size tables with horizontal scrolling if needed.

## Accessibility

- All images need meaningful alt text.
- Icon-only buttons need accessible labels.
- Keyboard focus states should be visible.
- Text must meet contrast requirements against dark imagery.
- Buttons and controls should have stable dimensions and avoid layout shift.

## Testing And Verification

Verification should include:

- Install/build commands for the selected Next.js app.
- Lint or type checks if configured.
- Responsive visual check at desktop and mobile widths.
- Confirm all routes render: `/`, `/shop`, at least one `/shop/[slug]`, `/lookbook`, `/brand`, `/size-guide`, `/contact`.
- Confirm local images load from the project asset directory after copying them into the app.

## Scope Boundaries

Included in v1:

- Multi-page static storefront.
- Shop/product UI.
- Lookbook and brand pages.
- Size guide.
- Contact/newsletter UI.
- Future-ready product and checkout boundaries.

Deferred:

- Live checkout.
- User accounts.
- Real inventory sync.
- Admin dashboard/CMS.
- Real newsletter provider integration.
- Payment processing.

## Self Review

- No unresolved decisions remain in the design.
- The site scope is focused enough for one implementation plan.
- The checkout behavior is explicit: frontend-ready, no live payments in v1.
- The requested target folder is clear: `D:\VYRN Clothing\VYRN_Web`.
- The design distinguishes user instructions from attached/inspiration image content.

