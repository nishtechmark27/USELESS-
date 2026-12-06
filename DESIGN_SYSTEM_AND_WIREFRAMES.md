# USELESS™ — Design System, Sitemap, User Flows & Wireframes

> **Environment Note:** No Figma MCP/plugin integration is available in this environment, so no external `.fig` file was created. This document serves as the complete design specification, component inventory, grid architecture, and responsive wireframe blueprint alongside the live coded design system.

---

## 1. Brand Direction
- **Name:** `USELESS™`
- **Description:** The World's Most Useless Company.
- **Tagline:** `BUY NOTHING. GET EVERYTHING.`
- **Hero Headline:** `THE WORLD'S MOST USELESS COMPANY.`
- **Hero Subhead:** `Extraordinary products. Zero purpose.`
- **Primary CTA:** `DISCOVER THE USELESS →`
- **Aesthetic Thesis:** Luxury museum catalog meets deadpan conceptual art object store. Generous warm cream paper grounds (`#F4F1E8`), sharp editorial 1px rules, oversized serif headlines (`Playfair Display`), clinical technical specs (`Space Grotesk`), dark cinematic gallery rooms (`#171717`), and surgical Acid Lime (`#B6F33A`) highlights.

---

## 2. Design System Tokens

### Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-cream` | `#F4F1E8` | Primary editorial paper background, light surfaces |
| `--color-cream-muted` | `#EAE5D7` | Subtle tinted panels, image pedestals |
| `--color-black` | `#171717` | Primary ink, dark cinematic sections, high-contrast buttons |
| `--color-obsidian` | `#0F0F0F` | Deepest dark gallery section & preloader |
| `--color-lime` | `#B6F33A` | Primary kinetic accent, Useless Meter peak, active badges |
| `--color-stone` | `#8A8984` | Muted editorial captions, secondary metadata |
| `--color-border` | `rgba(23, 23, 23, 0.14)` | Hairline editorial grid dividers |
| `--color-border-dark` | `rgba(244, 241, 232, 0.16)` | Hairline dividers on dark sections |

### Typography Scale
- **Display Serif:** `'Playfair Display', Georgia, serif`
  - Hero: `clamp(3.25rem, 8.5vw, 8.25rem)`, line-height `0.92`, tracking `-0.03em`
  - H1 Page Title: `clamp(2.5rem, 5.5vw, 5.25rem)`, line-height `0.98`, tracking `-0.025em`
  - H2 Section: `clamp(2rem, 3.8vw, 3.5rem)`, line-height `1.04`
- **UI & Spec Label:** `'Space Grotesk', sans-serif`
  - Micro label: `11px` / `0.6875rem`, uppercase, tracking `0.16em`
  - Navigation / Buttons: `12px–13px`, uppercase, tracking `0.12em`
  - Price & Useless Score: `tabular-nums`
- **Body Copy:** `'Inter', sans-serif`
  - Editorial Lead: `clamp(1.0625rem, 1.4vw, 1.375rem)`, line-height `1.55`
  - Body: `1rem` (`16px`), line-height `1.65`

### Responsive Grids
- **Desktop (1440px+):** 12-column editorial grid, `32px` gutter, `48px` outer margin, max content width `1440px` (full-bleed bands allowed).
- **Laptop (1024px–1366px):** 12-column grid, `24px` gutter, `32px` outer margin.
- **Tablet (768px–1023px):** 8-column grid, `20px` gutter, `24px` outer margin.
- **Mobile (320px–767px):** 4-column grid, `16px` gutter, `16px` outer margin.

---

## 3. Sitemap (All 26 Public Routes)

```
USELESS™
├── Discovery & Commerce
│   ├── /                          01. Home
│   ├── /shop                      02. Shop All (Filter, Sort, Search)
│   ├── /collections               03. Collections
│   ├── /new-arrivals              04. New Arrivals
│   ├── /best-sellers              05. Best Sellers
│   ├── /limited-edition           06. Limited Edition
│   ├── /product/:slug             07. Dynamic Product Detail Page
│   ├── /compare                   08. Product Comparison
│   ├── /wishlist                  09. Wishlist
│   └── /search                    10. Search Results
├── Editorial & Brand World
│   ├── /our-story                 11. Our Story
│   ├── /philosophy                12. Our Philosophy
│   ├── /experience                13. The Experience (Interactive Motion Showcase)
│   └── /journal                   14. Journal / Blog
├── Demo Checkout & Optional Account
│   ├── /cart                      15. Shopping Cart
│   ├── /checkout                  16. Checkout (Frontend Demo)
│   ├── /order-confirmation/:orderId 17. Order Confirmation (Frontend Demo)
│   ├── /track-order               18. Track Your Order (Frontend Demo)
│   ├── /auth                      19. Login / Register (Optional Demo)
│   └── /account                   20. My Account (Optional Demo)
└── Support & Legal
    ├── /contact                   21. Contact Us
    ├── /faq                       22. FAQ / Help Center
    ├── /privacy-policy            23. Privacy Policy
    ├── /terms                     24. Terms & Conditions
    ├── /shipping-returns          25. Shipping & Returns
    └── /refund-policy             26. Refund Policy
```

---

## 4. Primary User Flows
1. **Editorial Discovery Flow:** `/` (Hero + Kinetic USELESS™) → Featured / Useless of the Month → `/product/:slug` → Lightbox Zoom + Useless Meter + Certificate → Flying Add-to-Cart → `/cart` → `/checkout` (Demo) → `/order-confirmation/:orderId` → `/track-order`.
2. **Curated Catalog Flow:** Floating Nav (`Shop` / `Collections`) → `/shop` (Category chips + Sort + Live Search) → Add to Compare (`/compare`) or Wishlist (`/wishlist`) → `/product/:slug`.
3. **Brand Immersion Flow:** `/our-story` → `/philosophy` → `/experience` (interactive motion lab & Useless Meter simulator) → `/journal`.

---

## 5. Responsive Wireframe Blueprints (1440px / 768px / 390px)

### Floating Navigation Bar
- **Desktop (1440px):** Centered floating pill (`max-width: 1280px`), glassmorphic cream/dark adaptive backdrop, left `USELESS™`, center links (`Shop`, `Collections`, `Our Story`, `Journal`), right action icons (`Search`, `Wishlist [count]`, `Cart [count]`). Compacts vertically on scroll > 60px.
- **Tablet (768px):** Left `USELESS™`, condensed center links (`Shop`, `Collections`, `Story`, `Journal`) + right icons, or slide-down menu toggle.
- **Mobile (390px):** Compact pill (`USELESS™` left, `Search` + `Cart [count]` + `Menu` button right). Full-screen kinetic menu drawer with all primary & secondary routes + Wishlist count.

### Homepage Wireframe (12 Sections)
1. **Hero:** Full-viewport split/layered editorial canvas — oversized `THE WORLD'S MOST USELESS COMPANY.` + floating 3D-feel surreal object (`Premium Brick` / `Luxury Air Box`) + `DISCOVER THE USELESS →` CTA. Mobile stacks headline above hero object with zero overflow.
2. **Ticker Marquee:** Continuous kinetic ticker (`BUY NOTHING. GET EVERYTHING. • ZERO PURPOSE • CERTIFIED POINTLESS •`).
3. **Featured Objects:** Asymmetrical 3-up editorial grid (large 7-col anchor card + stacked 5-col cards).
4. **Shop by Collection:** 4 curated visual rooms (`Architectural Weight`, `Atmospheric Goods`, `Silent Tech`, `Void Stationery`).
5. **Useless of the Month (Dark Cinematic Band):** `#171717` room spotlighting `Luxury Air Box` with parallax framing, radial badge, and direct CTA.
6. **Best Sellers:** Horizontal scrollable / grid showcase with quick-add & wishlist toggle.
7. **Brand Philosophy:** Sticky left manifesto (`0% Utility. 100% Presence.`) + right editorial paragraphs & stats.
8. **Pointless Awards:** Thin-ruled exhibition table of fabricated design & futility awards (2024–2026).
9. **VIP Nothing Club:** Editorial dark/lime feature block for the satirical membership tier (zero login required; instant local badge).
10. **Interactive Useless Meter Showcase:** Interactive dial/meter comparing futility scores across objects.
11. **Journal Highlights:** 3 editorial essays from *The Journal of Non-Utility*.
12. **Newsletter & Final CTA + Footer:** Acid-lime/black final statement + Newsletter form + Footer displaying `USELESS™`, `THE WORLD'S MOST USELESS COMPANY.`, `Team Name: Shadow Company`, `Team ID: TEAM-26-OO13`, `© 2026 USELESS™. All rights reserved.`.

### Product Detail Page Wireframe (`/product/:slug`)
- **Desktop (1440px):** 12-col split: Cols 1–7 Sticky Editorial Gallery (large 4:5 stage, hover zoom lens, angle thumbnails, click-to-lightbox modal) | Cols 8–12 Product Campaign Panel (Series tag, Oversized `Playfair` title, fictional INR price, demo availability notice, humorous tagline, Quantity + Magnetic `ADD TO CART` with fly-to-cart trigger, Wishlist & Compare actions, Animated `Useless Meter` bar/dial, Pointless Rating).
- **Lower Campaign Band:**
  - *Why It Exists* editorial spread
  - *Fictional Certificate of Uselessness* (interactive printable/inspectable seal with serial number)
  - *Origin Story* dark parallax narrative
  - *Accordion Specs* (Specifications, Materials & Dimensions, What's Included, Care Instructions, Shipping & Returns)
  - *Related Products / You May Also Like* + *Recently Viewed* strip + Humorous Final CTA.
- **Tablet (768px) & Mobile (390px):** Full-bleed swipeable gallery with dot/thumbnail strip, sticky bottom or inline Add-to-Cart bar, single-column stacked Certificate & Accordions.
