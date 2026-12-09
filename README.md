# jp-ec-dense-ui

An **Agent Skill** for building UIs in the dense, loud "Japanese e-commerce portal" style: packed information, banners everywhere, red/yellow/orange accents, 【bracket】 labels, "今だけ！" speech bubbles. It uses the open Agent Skills format (`SKILL.md` + supporting files), so coding agents such as Cursor cloud agents and Claude Code can use it.

**[Live demo](https://yasufabric.github.io/jp-ec-dense-ui/)** · [Install](#install) · [Usage](#usage) · [日本語](#日本語)

It ships a dependency-free CSS design system (`jp-*` classes), a small set of React (TSX) components, and a JSON component catalogue for generative UI.

## Demo

**Live demo: https://yasufabric.github.io/jp-ec-dense-ui/** (all pages are static HTML + `jp-ec.css`, no build step; sources in `jp-ec-dense-ui/assets/demo/`)

### Practical samples
Believable pages a small shop or product team could ship: honest deadlines and prices, restrained animation, brand colour via token overrides (`.jp-theme-green`, `.jp-theme-blue`).

| Shop top | Product page | Campaign LP | B2B SaaS LP |
|---|---|---|---|
| <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/shop-top.html"><img src="docs/shop-top-1280-top.png" width="230" alt="Shop top"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/product.html"><img src="docs/product-1280-top.png" width="230" alt="Product page"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/campaign.html"><img src="docs/campaign-1280-top.png" width="230" alt="Campaign LP"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/saas-lp.html"><img src="docs/saas-lp-1280-top.png" width="230" alt="B2B SaaS LP"></a> |

### Just for fun (parody)
Turned all the way up. Each page is labelled as a joke and is not tied to any real company.

| Mega sale parody | Streaming-service homage | Minimal phone-page homage |
|---|---|---|
| <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/sale-event.html"><img src="docs/sale-event-1280-top.png" width="230" alt="Mega sale parody"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/stream.html"><img src="docs/stream-1280-top.png" width="230" alt="Streaming-service homage"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/phone.html"><img src="docs/phone-1280-top.png" width="230" alt="Minimal phone-page homage"></a> |

> ⚠️ All pages are **fictional demos / parody**. Shop names, prices, discounts, reviews, rankings and coupons are made up. No company's logos, names or assets are used, and this project is not affiliated with any company. For real products show only factual information (fake discounts or "only a few left" claims can be illegal, e.g. under Japan's Act against Unjustifiable Premiums and Misleading Representations).

## What's inside

```
jp-ec-dense-ui/
  SKILL.md                      The skill: when to use it, design principles, tokens, component catalogue, do/don't, accessibility
  assets/
    jp-ec.css                   Framework-agnostic tokens + component classes
    react/                      Badge, SaleBanner, PriceBlock, Countdown, RankingBadge, ReviewStars, ProductCard, ShopHeader, GenUiRenderer
    demo/                       gallery.html + 7 demo pages (shop-top, product, campaign, saas-lp, sale-event, stream, phone)
  references/
    generative-ui.md            Using it with generative UI (Gemini etc.) and A2UI-style pipelines, plus a paste-in system prompt
    components.schema.json      Declarative component catalogue (JSON Schema)
    example-surface.json        Example that uses the catalogue
    research-notes.md           Sources behind the style rules
docs/                           Screenshots
index.html                      Redirects to the demo gallery (GitHub Pages)
```

## Install

### Cursor (including cloud agents)
Run this once from your repository root (requires Node.js):

```bash
npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/jp-ec-dense-ui
```

### Claude Code

```bash
npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .claude/skills/jp-ec-dense-ui
```

Without Node.js, clone the repo and copy the `jp-ec-dense-ui/` folder:

```bash
git clone --depth 1 https://github.com/yasufabric/jp-ec-dense-ui /tmp/jp-ec-dense-ui
mkdir -p .cursor/skills   # or .claude/skills for Claude Code
cp -r /tmp/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/
```

Then ask something like "Make this product's landing page look like a Japanese e-commerce site" and the agent will pick up the skill.

### Generative UI
See [`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md). It has a system-prompt snippet to paste into Gemini and similar models, and explains how to use declarative JSON (a flat component list in the style of Google's A2UI).

## Usage

### 1. Just ask your agent (easiest)
After installing, open the project in Cursor or Claude Code and ask in plain words. The agent reads `SKILL.md` and copies the CSS/components into your project for you. Example prompts:

- "Make this service's landing page look like a Japanese e-commerce site (jp-ec-dense-ui)."
- "Add a 楽天-style sale banner with a countdown to the top of `index.html`."
- "Turn the product list into a dense Japanese shop grid with ranking badges and review stars."

If the agent doesn't pick it up on its own, mention the skill by name: "use the jp-ec-dense-ui skill".

### 2. Use the CSS directly (plain HTML)
Copy `jp-ec-dense-ui/assets/jp-ec.css` into your site, then:

```html
<link rel="stylesheet" href="jp-ec.css">
<body class="jp-root">
  <div class="jp-page">
    <span class="jp-badge">送料無料</span>
    <div class="jp-price">
      <span class="jp-price__old">¥1,980</span>
      <span class="jp-price__now">980<small>円</small></span>
    </div>
  </div>
</body>
```

Open `assets/demo/gallery.html` in a browser to see every component, and copy the parts you need.

### 3. Use the React components
Copy `jp-ec-dense-ui/assets/react/` and `jp-ec.css` into your project (React 18+, no other dependencies):

```tsx
import "./jp-ec.css";
import { Badge, PriceBlock, Countdown } from "./react";

export function Hero() {
  return (
    <>
      <Badge tone="yellow" bracket>送料無料</Badge>
      <PriceBlock price={980} listPrice={1980} points={10} />
      <Countdown until="2026-12-31T23:59:59+09:00" />
    </>
  );
}
```

### 4. Generative UI (Gemini etc.)
Paste the system-prompt snippet from `references/generative-ui.md` into your Gemini / LLM call and serve `jp-ec.css` with the generated page. For JSON-based UIs, give the model `components.schema.json` and render its output with `GenUiRenderer`.

## 日本語

日本の通販サイト風（情報がぎっしり、バナーだらけ、赤・黄・オレンジ、【】ラベル、「今だけ！」の吹き出し）のUIを作るための **Agent Skill** です。Cursor のクラウドエージェント、Claude Code などのコーディングエージェントから使える、オープンな Agent Skills 形式（`SKILL.md` + 補助ファイル）になっています。

依存ゼロの CSS デザインシステム（`jp-*` クラス）、小さな React（TSX）コンポーネント集、そして生成UI向けの JSON コンポーネントカタログを同梱しています。

### デモ

**ライブデモ: https://yasufabric.github.io/jp-ec-dense-ui/**（すべて静的HTML＋`jp-ec.css`だけ。ビルド不要。ソースは `jp-ec-dense-ui/assets/demo/`）

#### 実用サンプル
小さなお店やプロダクトがそのまま使えるトーンのページ。締切や価格は正直に書き、動きは控えめです。ブランドカラーはトークンの上書き（`.jp-theme-green` / `.jp-theme-blue`）で変えられます。

| ショップTOP | 商品詳細 | キャンペーンLP | B2B SaaS LP |
|---|---|---|---|
| <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/shop-top.html"><img src="docs/shop-top-1280-top.png" width="230" alt="ショップTOP"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/product.html"><img src="docs/product-1280-top.png" width="230" alt="商品詳細"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/campaign.html"><img src="docs/campaign-1280-top.png" width="230" alt="キャンペーンLP"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/saas-lp.html"><img src="docs/saas-lp-1280-top.png" width="230" alt="B2B SaaS LP"></a> |

#### ネタ（パロディ）
スタイルを限界まで盛ったページ。どれもジョークと明記していて、特定の企業とは無関係です。

| 超スーパー大感謝祭 | 動画配信サービス風 | ミニマルなスマホページ風 |
|---|---|---|
| <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/sale-event.html"><img src="docs/sale-event-1280-top.png" width="230" alt="超スーパー大感謝祭"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/stream.html"><img src="docs/stream-1280-top.png" width="230" alt="動画配信サービス風"></a> | <a href="https://yasufabric.github.io/jp-ec-dense-ui/jp-ec-dense-ui/assets/demo/phone.html"><img src="docs/phone-1280-top.png" width="230" alt="ミニマルなスマホページ風"></a> |

> ⚠️ すべて **架空のデモ／パロディ** です。店名・価格・割引・レビュー・ランキング・クーポンは架空で、特定の企業のロゴ・名称・素材は使用していません。実在のサービスで使うときは、事実に基づく情報だけを載せてください（架空の割引や「残りわずか」などの表示は景品表示法上の問題になりえます）。

### 中身

```
jp-ec-dense-ui/
  SKILL.md                      スキル本体（いつ使うか、デザイン原則、トークン、コンポーネント一覧、Do/Don't、アクセシビリティ）
  assets/
    jp-ec.css                   フレームワーク非依存のトークン + コンポーネントクラス
    react/                      Badge, SaleBanner, PriceBlock, Countdown, RankingBadge, ReviewStars, ProductCard, ShopHeader, GenUiRenderer
    demo/                       gallery.html と7つのデモページ（shop-top, product, campaign, saas-lp, sale-event, stream, phone）
  references/
    generative-ui.md            生成UI（Gemini など）や A2UI 風パイプラインでの使い方、貼り付け用システムプロンプト
    components.schema.json      宣言的なコンポーネントカタログ（JSON Schema）
    example-surface.json        カタログの使用例
    research-notes.md           スタイルの根拠にした資料メモ
docs/                           スクリーンショット
index.html                      デモ一覧へのリダイレクト（GitHub Pages）
```

### インストール

#### Cursor（クラウドエージェントを含む）
リポジトリのルートに `.cursor/skills/` を作り、このリポジトリの `jp-ec-dense-ui/` フォルダをそのままコピーします。

プロジェクトのルートで1行実行するだけです（Node.js が必要）。

```bash
npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/jp-ec-dense-ui
```

#### Claude Code
`.claude/skills/` にコピーします。

```bash
npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .claude/skills/jp-ec-dense-ui
```

Node.js を使わない場合は、リポジトリを clone して `jp-ec-dense-ui/` フォルダをコピーしてもOKです。

```bash
git clone --depth 1 https://github.com/yasufabric/jp-ec-dense-ui /tmp/jp-ec-dense-ui
mkdir -p .cursor/skills   # Claude Code なら .claude/skills
cp -r /tmp/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/
```

あとは「このサービスのLPを楽天っぽい日本のECサイト風にして」のように頼むと、スキルが読み込まれます。

#### 生成UI（Generative UI）で使う
[`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md) を参照してください。Gemini などに貼り付けて使うシステムプロンプトのスニペットと、宣言的なJSON（Google の A2UI 風のフラットなコンポーネントリスト）で使う方法をまとめています。

### 使い方

#### 1. エージェントに頼むだけ（いちばん簡単）
インストールしたら、Cursor や Claude Code でプロジェクトを開いて普通に頼むだけです。エージェントが `SKILL.md` を読んで、必要な CSS や部品をプロジェクトにコピーしてくれます。例：

- 「このサービスのLPを日本の通販サイト風にして（jp-ec-dense-ui）」
- 「`index.html` の上に、カウントダウン付きの楽天っぽいセールバナーを足して」
- 「商品一覧を、ランキングバッジとレビューの★付きのぎっしりしたグリッドにして」

うまく反応しないときは「jp-ec-dense-ui スキルを使って」と名前を出してください。

#### 2. CSS だけ使う（素のHTML）
`jp-ec-dense-ui/assets/jp-ec.css` をサイトにコピーして、`<body class="jp-root">` の中で `jp-badge` や `jp-price` などのクラスを使います（上の英語セクションの例を参照）。`assets/demo/gallery.html` をブラウザで開くと全部品が見られるので、欲しい部分をコピーしてください。

#### 3. React の部品を使う
`assets/react/` と `jp-ec.css` をプロジェクトにコピーして、`import { Badge, PriceBlock, Countdown } from "./react";` のように使います（React 18以上、ほかの依存なし）。

#### 4. 生成UI（Gemini など）
`references/generative-ui.md` のシステムプロンプトを Gemini などに貼り付け、生成されたページと一緒に `jp-ec.css` を配信します。JSONで画面を組む場合は、`components.schema.json` をモデルに渡して、出力を `GenUiRenderer` で表示します。

## License

[MIT](LICENSE) © 2026 yasufabric
