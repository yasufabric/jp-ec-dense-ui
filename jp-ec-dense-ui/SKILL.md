---
name: jp-ec-dense-ui
description: Build UIs in the dense, loud "Japanese e-commerce portal" style (楽天っぽい / Yahoo!ショッピング-like shop pages): packed information, red/yellow/orange accents, 【bracket】 labels, starburst badges, struck-through prices with huge red sale price, countdowns, ranking medals, review stars, tab navigation, long vertical pages. Use when the user asks for a Japanese EC / 楽天風 / "cluttered Japanese shop" look — for Japanese or English copy — for a shop, product, listing, campaign or SaaS/tool landing page, for "a normal Western site redone in Japanese-EC style", for a parody, or for generative-UI output (Gemini, A2UI-style JSON) in this style. Ships a CSS design system, React components and a JSON component catalogue. Not for minimal or luxury designs.
---

# jp-ec-dense-ui — dense Japanese EC portal style

Style summary: **information density = trust**. Pages look like a shopping-street flyer: tight spacing, many labels, loud colour, proof everywhere (rank, ★, review counts), several CTAs. Density is a means; *proof is the point* (see `references/research-notes.md`). Long ≠ messy: it must still be organised in clear bands.

## Assets (relative to this folder)
| Path | What |
|---|---|
| `assets/jp-ec.css` | Framework-agnostic tokens (`--jp-*`) + component classes (`jp-*`). Only stylesheet needed. |
| `assets/react/*.tsx` | `Badge, SaleBanner, PriceBlock, Countdown, RankingBadge, ReviewStars, ProductCard, ShopHeader` (+ `GenUiRenderer`). React 18+, no other deps. Import `assets/jp-ec.css` once. |
| `assets/demo/*.html`, `img/` | Showcase pages generated *with this skill* from one-line prompts (see README / `gallery.html`). Plain HTML + `jp-ec.css`; photos in `img/` (credits: `references/image-credits.md`). Use them as examples, not templates. |
| `references/generative-ui.md`, `components.schema.json`, `example-surface.json` | Generative-UI / A2UI-style usage. |
| `references/research-notes.md` | Sources behind the rules. |

Copy `assets/jp-ec.css` (and `assets/react/` for React projects) into the target project; don't edit the skill folder in place. Put `class="jp-root"` on `<body>` (or a wrapper) and a `.jp-page` (max 980px) inside.

## Design principles
1. **Pack it**: gaps 6–8px, base text 13px (floor 12px), grid cards 4-up desktop / 2-up mobile. No hero-with-whitespace.
2. **Everything has a label**: prefix titles with `【送料無料】【ポイント10倍】`-style brackets (`.jp-bracket`), chips (`.jp-badge`), medals (`.jp-rank`).
3. **Price is the loudest thing**: struck-through list price, 38px red sale price, `%OFF` chip, tax note, points.
4. **Urgency devices, sparingly**: countdown, `今だけ！` bubble, starburst (`.jp-burst`), ticker. Max ~1 blinking/animated element per viewport.
5. **Stacked CTAs**: 3 full-width buttons (primary orange, red secondary, ghost "お気に入り"); sticky 2-button bar on mobile (`.jp-stickybar`).
6. **Banded structure**: shop header → tabs → ticker → event banner → badge row → product block → features → specs → comparison → related grid → reviews → footer. Section headings are coloured bands (`.jp-h`, `.jp-h--bar`, `.jp-h--yellow`).
7. **Borders and bevels, not shadows-and-blur**: 1px grey lines, double borders (`.jp-box--double`), dashed coupon boxes, gradient bands, bevelled buttons. Flat white panels on grey page.

## Tokens (see top of `jp-ec.css`)
Red `#bf0000` / hot `#e60012`, yellow `#ffe600`, orange `#ff6a00`, pink panel `#fff0f0`, cream `#fffbe6`, link blue `#0033cc`, text `#333`. Font stack: Hiragino Kaku Gothic ProN / Yu Gothic UI / Meiryo / Noto Sans JP (system fonts only, free). Weights: 700–900 for labels and prices. Max 3 accent hues per screen.

## Component catalogue → class / React
| Need | CSS | React |
|---|---|---|
| Chip / 【label】 | `.jp-badge[--yellow/orange/outline/dark/l]`, `.jp-bracket` | `<Badge tone bracket>` |
| Event banner with outlined title | `.jp-banner[--yellow]` + `__kicker/__title/__sub` | `<SaleBanner title="…**撃つ！**" burst>` |
| Starburst / bubble / ribbon | `.jp-burst[--red/s/l/tilt]`, `.jp-bubble`, `.jp-ribbon` | (CSS only) |
| Price | `.jp-price` + `__old/__now/__off/__tax`, `.jp-point` | `<PriceBlock price listPrice points>` |
| Countdown | `.jp-countdown` + `__box` | `<Countdown until>` |
| Ranking | `.jp-rank[--1/2/3]`, `.jp-rankline` | `<RankingBadge rank line>` |
| Stars + count | `.jp-stars` (`--pct`), `.jp-review*` | `<ReviewStars score count>` |
| Product card/grid | `.jp-card`, `.jp-grid[--4/5]` | `<ProductCard …>` |
| Shop header / tabs / ticker | `.jp-topbar .jp-shophead .jp-tabs .jp-ticker .jp-crumb` | `<ShopHeader tabs ticker>` |
| Tables / coupon / checklist | `.jp-table`, `.jp-compare`, `.jp-coupon`, `.jp-check` | (CSS only) |
| Buttons | `.jp-btn[--red/ghost/block/s]` | (CSS only) |
| Boxes / headings | `.jp-box[--double/yellow/dash]`, `.jp-h[--bar/yellow]` | (CSS only) |

## Language and tone
- **Japanese copy**: `lang="ja"`, bracket labels like `【送料無料】`, `今だけ！`.
- **English copy** (transplanting the style onto a Western-style site): `<html lang="en">` on a `.jp-root` (switches to the Latin-first font stack), real English sentences, and keep the *visual* devices: 【FREE SHIPPING】-style brackets around English words, ★ ratings with counts, `¥`/`$` prices with struck-through list price, medals, banners, coupons. A few Japanese accents (【】, 送料無料 as a tiny secondary label, 位) are fine when they are part of the look; the copy must still read as natural English. React components take `lang="en"`.
- **Brand colour**: override tokens (`.jp-theme-blue`, `.jp-theme-green`, or your own `--jp-red*`, `--jp-banner-top`, `--jp-cta-*`). Keep ≤3 accent hues.

## Photos
Use real photos for products/places (`<div class="jp-ph jp-ph--3x2"><img src="…" alt="…"></div>`; cards use `.jp-card__img img`). Free-licensed only (Pexels/Unsplash), self-hosted (no hotlinking), ≤ ~200 KB each, no recognisable faces or real brand products, and list sources in `references/image-credits.md`. Emoji/CSS art is OK only as a fallback.

## How to apply (page recipes)
Write the whole page from these recipes plus the component table; don't copy a showcase page wholesale.
- **Shop home**: topbar → logo + search + cart → red tab nav → ticker (one real notice) → [category sidebar | hero banner + banner tabs] → news list → "best sellers" grid (rank medals only if labelled with the real basis) → subscription/feature banner → shipping table + latest reviews → big link footer.
- **Product / listing page**: breadcrumb → [photo gallery | title with 【brackets】, rank line, stars+count, price block, options, 3 stacked CTAs, coupon] → bullet features → spec table + shipping/payment tables → FAQ (`.jp-faq`) → reviews → related grid; sticky buy bar on mobile.
- **Campaign page**: ticker → event banner (`.jp-banner`) → real countdown + dates → coupon cards with terms (`.jp-couponcard`) → product grid → steps (`.jp-steps`) → FAQ.
- **SaaS / tool landing page**: header + CTA → hero (badges, one-line promise, check list, product mock) → logos/numbers → feature cards → steps → testimonials (`.jp-quote`) → pricing (`.jp-plans`, struck-through yearly price only if true) → comparison table vs status quo → FAQ → final banner; sticky CTA on mobile.
- **Parody / "Western site in JP-EC style"**: keep the original archetype's *layout* (e.g. minimal brand page, product launch) but fill every gap with labels, rank medals, coupons, countdowns, point badges and a "ネタ / parody" notice at the top. Everything fictional; no real brands.
Non-shop pages: the "product" is your offer; real price/plan, real data or omit; numbered `POINT 1/2/3` rows for features; sticky CTA on mobile. For inline-CSS-only hosts, inline `jp-ec.css`.
Workflow: (1) write the page, (2) screenshot at 1280px and 390px (Playwright/Chromium), (3) check `document.documentElement.scrollWidth <= innerWidth`, nothing overlapping, text readable, (4) fix real bugs only, then done.

## Do
- Use real data for rank, review counts, deadlines. For parody/demo pages state that visibly (small banner) and use sample data.
- Keep one H1; headings in order. Use real `<table>`, `<nav>`, `<button>`/`<a>`.
- Give mascot/product images real `alt`; decorative emoji `aria-hidden`.
- Keep line-height ≥1.4 even though spacing is tight; make rows scannable with dividers (dotted lines).

## Don't
- Don't imitate or copy any company's logo, name, exact layouts or assets; don't use the word "Rakuten" in product names. The style is generic.
- Don't fake scarcity (fake timers, fake "残りわずか", fake discounts) in real products — a dark pattern, and fake reference prices can breach Japan's 景品表示法 (misleading price displays). Demos must be labelled.
- Don't exceed 3 accent hues, don't use yellow text on white or white text on yellow, don't go under 12px text.
- Don't make everything blink; don't autoplay sound; don't use infinite carousels as the only way to reach content.

## Accessibility checklist
- Contrast ≥ 4.5:1 for text (red `#bf0000`/`#e60012` on white OK; yellow only as background with dark red/black text).
- `prefers-reduced-motion`: `.jp-blink`, `.jp-pulse`, `.jp-ticker` animations are disabled in `jp-ec.css`; keep it that way. Nothing may flash more than 3×/sec.
- Countdown uses `role="timer"` (not live-announced); show the deadline date in plain text too.
- Tap targets ≥ 44px (`.jp-btn` is), visible `:focus-visible` outline is provided.
- Stars: don't rely on ★ glyph alone — numeric score and count are in text.
- Set `lang` to the page language (`ja` or `en`); avoid text baked into images without equivalent HTML text.

## Generative UI (Gemini / A2UI-style pipelines)
- **Free-form HTML**: paste the system-prompt snippet from `references/generative-ui.md` into your Gemini / LLM call and serve `jp-ec.css` next to the output.
- **Declarative**: constrain the model to `references/components.schema.json` (flat `{id, component, …props}` list, children by id, `root` required — shaped like Google's A2UI `updateComponents` payloads); render with `assets/react/GenUiRenderer.tsx`. Allow-list components, render text as text, validate URLs. Details and what was verified about Google's Generative UI / A2UI: `references/generative-ui.md`.
