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
