# Using this style from generative-UI pipelines

## What was verified (checked Dec 2026)
- **Google "Generative UI"** (Google Research, 2025-11-18): research + product experiments where Gemini generates a whole custom UI/web page per prompt; shipped as *dynamic view* and *visual layout* in the Gemini app and in AI Mode in Search. Method = a server with tools (image gen, search), carefully written **system instructions**, and **post-processors**; output is a full web page rendered as-is. Sources: https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/ and the paper page https://generativeui.github.io/ ("Generative UI: LLMs are Effective UI Generators").
- **A2UI (Agent-to-User Interface)** — exists, open source, announced by Google 2025-12-15: agents send a **declarative JSON** UI description; the client renders it with its own trusted **component catalog** (renderers: Lit, Angular, Flutter, React, etc.; also usable via Google ADK). UI is a **flat list of components with id references**; messages are `createSurface` (with a `catalogId`), `updateComponents`, `updateDataModel`, `deleteSurface`. Custom catalogs are supported. Sources: https://github.com/google/A2UI (now also https://github.com/a2ui-project/a2ui), spec https://github.com/google/A2UI/blob/main/specification/v0_9/docs/a2ui_protocol.md, blog https://developers.googleblog.com/introducing-a2ui-an-open-project-for-agent-driven-interfaces/, ADK docs https://github.com/google/adk-docs/blob/main/docs/integrations/a2ui.md.
- Not verified: whether Gemini's consumer "dynamic view" accepts a user-supplied design system (assume it does not; use the snippet below in your own pipeline / AI Studio / API calls).

## Two ways to use jp-ec-dense-ui
1. **Free-form HTML generation** (Gemini API / AI Studio / any LLM that emits a page): paste the system-prompt snippet below, and ship `assets/jp-ec.css` as the only stylesheet.
2. **Declarative (A2UI-style)**: give the model `components.schema.json` as the allowed catalogue; the model emits a flat component list (see `example-surface.json`); render with `assets/react/GenUiRenderer.tsx` (React) or map names to `.jp-*` classes in any other renderer. To register this as a *real* A2UI custom catalog, port the schema into the A2UI catalog format per the spec — `components.schema.json` here is A2UI-**shaped** (id + component + props, children by id) but was only validated as plain JSON Schema, not against A2UI's catalog meta-schema.

Safety: render only allow-listed components, render text as text (never raw HTML), validate hrefs (`GenUiRenderer` allows only `http(s)://`, `/`, `#`), and cap tree depth. Countdown `until` must be a real deadline.

## System-prompt snippet (paste as-is; works for Gemini, Claude, GPT)
```
You generate user interfaces in the "Japanese EC portal" style (dense, loud, trust-through-information).
Use ONLY the classes from jp-ec.css (prefix jp-) and the component catalogue provided. Do not invent new colours or fonts.

Rules:
1. Density: tight 6-8px gaps, 13px base text (never below 12px), long titles stuffed with 【bracket labels】 and proof words (ランキング1位, ★4.8, 送料無料, ポイント10倍).
2. Palette: red #bf0000 / hot red #e60012 for prices and headers, yellow #ffe600 for highlights, orange #ff6a00 for CTAs, white panels, grey page bg. Max 3 accent hues.
3. Page order (long, vertical, mobile-first): shop header + tabs + ticker -> event banner -> trust badges row -> product/hero block (image, title, rank line, stars+count, price block with struck-through list price, countdown, coupon, 3 stacked CTAs) -> feature points -> spec table -> comparison table -> related product grid -> reviews -> footer. Add a sticky bottom CTA bar on mobile.
4. Price: list price struck through, sale price huge and red, tax note, % off badge. Never invent a discount against a price that was never charged for a real product.
5. Proof over decoration: every claim (rank, review count, "人気") must come from the provided data; if no data, omit it or mark the page as a demo/parody.
6. Accessibility: text contrast >= 4.5:1 (no yellow text on white, no light text on yellow), real alt text, headings in order, visible focus, tap targets >= 44px, blinking/marquee only via jp-blink/jp-ticker (they stop under prefers-reduced-motion), countdown must not be the only place a deadline appears.
7. Output: one complete HTML document, <link rel="stylesheet" href="jp-ec.css">, lang="ja", viewport meta, no external scripts. If a component catalogue is provided, output ONLY the JSON component list instead.
```
