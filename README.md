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

## Deploy (Cloudflare Workers)

静的 SSG のためアダプターは不要。`dist/` を Workers の静的アセットとして配信します。

### CLI（初回・手動）

```bash
npx wrangler login
npm run pages:deploy
```

### Git 連携（Workers Builds）

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → Workers & Pages → Create → Connect to Git
2. リポジトリ `kamei12043025/koshirae` を選択
3. 設定例:
   - Project name: `koshirae`
   - Production branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Path: `/`
   - API token: Create new token（名前例: `koshirae-deploy`）
4. 環境変数（Build）:
   - `NODE_VERSION` = `22`
   - `PUBLIC_SSGFORM_ENDPOINT`
   - `MICROCMS_SERVICE_DOMAIN`
   - `MICROCMS_API_KEY`（Encrypt 推奨）

以降、`main` への push / マージで本番デプロイされます。プレビューは non-production branch の Builds で確認できます。
