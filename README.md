# jp-ec-dense-ui

An **Agent Skill** for building UIs in the dense, loud "Japanese e-commerce portal" style: packed information, banners everywhere, red/yellow/orange accents, 【bracket】 labels, "今だけ！" speech bubbles. It uses the open Agent Skills format (`SKILL.md` + supporting files), so coding agents such as Cursor cloud agents and Claude Code can use it.

It ships a dependency-free CSS design system (`jp-*` classes), a small set of React (TSX) components, and a JSON component catalogue for generative UI.

## Demo

`jp-ec-dense-ui/assets/demo/index.html`: a fake product page for the browser game "しばシューター" (Shiba Shooter). Static HTML, no build step.

| Desktop 1280px | Mobile 390px |
|---|---|
| <img src="docs/desktop-1280-top.png" width="640" alt="Desktop view"> | <img src="docs/mobile-390-top.png" width="200" alt="Mobile view"> |

> ⚠️ The demo is a **parody**. All prices, discounts, reviews and rankings are **fictional samples**. No company's logos, names or assets are used, and this project is not affiliated with any e-commerce company. For real products, show only factual information (fake discounts or "only a few left" claims can be illegal, e.g. under Japan's Act against Unjustifiable Premiums and Misleading Representations).

## What's inside

```
jp-ec-dense-ui/
  SKILL.md                      The skill: when to use it, design principles, tokens, component catalogue, do/don't, accessibility
  assets/
    jp-ec.css                   Framework-agnostic tokens + component classes
    react/                      Badge, SaleBanner, PriceBlock, Countdown, RankingBadge, ReviewStars, ProductCard, ShopHeader, GenUiRenderer
    demo/index.html             Demo page
  references/
    generative-ui.md            Using it with generative UI (Gemini etc.) and A2UI-style pipelines, plus a paste-in system prompt
    components.schema.json      Declarative component catalogue (JSON Schema)
    example-surface.json        Example that uses the catalogue
    research-notes.md           Sources behind the style rules
docs/                           Screenshots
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

Then ask something like "Make this game's landing page look like a Japanese e-commerce site" and the agent will pick up the skill.

### Generative UI
See [`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md). It has a system-prompt snippet to paste into Gemini and similar models, and explains how to use declarative JSON (a flat component list in the style of Google's A2UI).

## 日本語

日本の通販サイト風（情報がぎっしり、バナーだらけ、赤・黄・オレンジ、【】ラベル、「今だけ！」の吹き出し）のUIを作るための **Agent Skill** です。Cursor のクラウドエージェント、Claude Code などのコーディングエージェントから使える、オープンな Agent Skills 形式（`SKILL.md` + 補助ファイル）になっています。

依存ゼロの CSS デザインシステム（`jp-*` クラス）、小さな React（TSX）コンポーネント集、そして生成UI向けの JSON コンポーネントカタログを同梱しています。

### デモ

`jp-ec-dense-ui/assets/demo/index.html`：ブラウザゲーム「しばシューター」の架空の商品ページ（ビルド不要の静的HTML）。

| デスクトップ 1280px | モバイル 390px |
|---|---|
| <img src="docs/desktop-1280-top.png" width="640" alt="デスクトップ表示"> | <img src="docs/mobile-390-top.png" width="200" alt="モバイル表示"> |

> ⚠️ デモは **パロディ** です。価格・割引・レビュー・ランキングはすべて **架空のサンプル** です。特定の企業のロゴ・名称・素材は使用していません。実在のサービスで使うときは、事実に基づく情報だけを載せてください（架空の割引や「残りわずか」などの表示は景品表示法上の問題になりえます）。

### 中身

```
jp-ec-dense-ui/
  SKILL.md                      スキル本体（いつ使うか、デザイン原則、トークン、コンポーネント一覧、Do/Don't、アクセシビリティ）
  assets/
    jp-ec.css                   フレームワーク非依存のトークン + コンポーネントクラス
    react/                      Badge, SaleBanner, PriceBlock, Countdown, RankingBadge, ReviewStars, ProductCard, ShopHeader, GenUiRenderer
    demo/index.html             デモページ
  references/
    generative-ui.md            生成UI（Gemini など）や A2UI 風パイプラインでの使い方、貼り付け用システムプロンプト
    components.schema.json      宣言的なコンポーネントカタログ（JSON Schema）
    example-surface.json        カタログの使用例
    research-notes.md           スタイルの根拠にした資料メモ
docs/                           スクリーンショット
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

あとは「このゲームのLPを楽天っぽい日本のECサイト風にして」のように頼むと、スキルが読み込まれます。

#### 生成UI（Generative UI）で使う
[`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md) を参照してください。Gemini などに貼り付けて使うシステムプロンプトのスニペットと、宣言的なJSON（Google の A2UI 風のフラットなコンポーネントリスト）で使う方法をまとめています。

## License

[MIT](LICENSE) © 2026 yasufabric
