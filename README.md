# jp-ec-dense-ui

日本の通販サイト風（情報がぎっしり、バナーだらけ、赤・黄・オレンジ、【】ラベル、「今だけ！」の吹き出し）のUIを作るための **Agent Skill** です。Cursor のクラウドエージェント、Claude Code などのコーディングエージェントから使える、オープンな Agent Skills 形式（`SKILL.md` + 補助ファイル）になっています。

依存ゼロの CSS デザインシステム（`jp-*` クラス）、小さな React（TSX）コンポーネント集、そして生成UI向けの JSON コンポーネントカタログを同梱しています。

## デモ

`jp-ec-dense-ui/assets/demo/index.html`：ブラウザゲーム「しばシューター」の架空の商品ページ（ビルド不要の静的HTML）。

| デスクトップ 1280px | モバイル 390px |
|---|---|
| <img src="docs/desktop-1280-top.png" width="640" alt="デスクトップ表示"> | <img src="docs/mobile-390-top.png" width="200" alt="モバイル表示"> |

> ⚠️ デモは **パロディ** です。価格・割引・レビュー・ランキングはすべて **架空のサンプル** です。特定の企業のロゴ・名称・素材は使用していません。実在のサービスで使うときは、事実に基づく情報だけを載せてください（架空の割引や「残りわずか」などの表示は景品表示法上の問題になりえます）。

## 中身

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

## インストール

### Cursor（クラウドエージェントを含む）
リポジトリのルートに `.cursor/skills/` を作り、このリポジトリの `jp-ec-dense-ui/` フォルダをそのままコピーします。

プロジェクトのルートで1行実行するだけです（Node.js が必要）。

```bash
npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/jp-ec-dense-ui
```

### Claude Code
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

### 生成UI（Generative UI）で使う
[`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md) を参照してください。Gemini などに貼り付けて使うシステムプロンプトのスニペットと、宣言的なJSON（Google の A2UI 風のフラットなコンポーネントリスト）で使う方法をまとめています。

## English

A portable Agent Skill that teaches coding agents (Cursor cloud agents, Claude Code, etc.) to build UIs in the dense, loud "Japanese e-commerce portal" style. It ships a dependency-free CSS design system, small React components, a demo page, and a JSON component catalogue for generative-UI / A2UI-style pipelines.

- Install: `npx degit yasufabric/jp-ec-dense-ui/jp-ec-dense-ui .cursor/skills/jp-ec-dense-ui` (Cursor) or `... .claude/skills/jp-ec-dense-ui` (Claude Code), run from your repository root.
- Generative UI: see [`jp-ec-dense-ui/references/generative-ui.md`](jp-ec-dense-ui/references/generative-ui.md).
- The demo is a parody: prices, reviews and rankings are fictional. This project is not affiliated with any e-commerce company.

## License

[MIT](LICENSE) © 2026 yasufabric
