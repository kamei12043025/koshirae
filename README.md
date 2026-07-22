# koshirae

飲食店専門 Web デザインスタジオ **koshirae** のコーポレートサイト。

## Stack

- [Astro](https://astro.build/) (SSG)
- Tailwind CSS v4
- React islands（Nav / Contact フォーム）
- Zod + SSGform（問い合わせ）
- microCMS（お知らせ）

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

`.env` に以下を設定:

- `PUBLIC_SSGFORM_ENDPOINT` … SSGform の送信 URL
- `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY` … お知らせ API（未設定時はフォールバック表示）

## Scripts

- `npm run dev` — 開発サーバー
- `npm run build` — 静的ビルド
- `npm run preview` — ビルド結果のプレビュー
- `npm run pages:deploy` — Cloudflare Pages へデプロイ（要 `npx wrangler login`）

## Deploy (Cloudflare Pages)

静的 SSG のためアダプターは不要。`dist/` を Pages に載せます。

### CLI（初回・手動）

```bash
npx wrangler login
npm run pages:deploy
```

### Git 連携（推奨）

本番は **`main` へのマージでデプロイ** します。開発は `develop`、リリース時に `main` へマージする流れです。

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages → Create → Pages → Connect to Git
2. リポジトリ `kamei12043025/koshirae` を選択
3. 設定:
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable `NODE_VERSION`: `22`
4. Build 用の環境変数を追加:
   - `PUBLIC_SSGFORM_ENDPOINT`
   - `MICROCMS_SERVICE_DOMAIN`
   - `MICROCMS_API_KEY`

以降、`main` への push / マージで本番デプロイされます。`develop` や PR 向けプレビューは Cloudflare の Preview deployments で確認できます。
