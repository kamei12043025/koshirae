import { createClient, type MicroCMSListContent } from 'microcms-js-sdk';

export type NewsTag = 'お知らせ' | 'コラム';

export type News = {
  title: string;
  tag: NewsTag;
  date: string;
  body: string;
  excerpt?: string;
};

export type NewsItem = News & MicroCMSListContent;

const serviceDomain = import.meta.env.MICROCMS_SERVICE_DOMAIN;
const apiKey = import.meta.env.MICROCMS_API_KEY;

function getClient() {
  if (!serviceDomain || !apiKey) return null;
  return createClient({ serviceDomain, apiKey });
}

const FALLBACK_NEWS: NewsItem[] = [
  {
    id: 'fallback-1',
    createdAt: '',
    updatedAt: '',
    publishedAt: '',
    revisedAt: '',
    title: 'koshirae、正式オープンのお知らせ',
    tag: 'お知らせ',
    date: '2025-04-10',
    body: '飲食店・食関連店舗を専門とするWebデザインスタジオとして、正式にサービスを開始しました。',
    excerpt: '飲食店・食関連店舗を専門とするWebデザインスタジオとして、正式にサービスを開始しました。',
  },
  {
    id: 'fallback-2',
    createdAt: '',
    updatedAt: '',
    publishedAt: '',
    revisedAt: '',
    title: '「お店らしさ」をWebで伝えるために大切なこと',
    tag: 'コラム',
    date: '2025-04-08',
    body: '写真・色・言葉のわずかな差が、来店意欲に大きく影響します。設計のポイントをまとめました。',
    excerpt: '写真・色・言葉のわずかな差が、来店意欲に大きく影響します。設計のポイントをまとめました。',
  },
  {
    id: 'fallback-3',
    createdAt: '',
    updatedAt: '',
    publishedAt: '',
    revisedAt: '',
    title: 'CMSでメニュー更新を自分でできる仕組みを作る',
    tag: 'コラム',
    date: '2025-03-25',
    body: 'microCMSを使えば、スマホからわずか2分でメニューや旬のおすすめを更新できます。',
    excerpt: 'microCMSを使えば、スマホからわずか2分でメニューや旬のおすすめを更新できます。',
  },
  {
    id: 'fallback-4',
    createdAt: '',
    updatedAt: '',
    publishedAt: '',
    revisedAt: '',
    title: '無料相談受付を開始しました',
    tag: 'お知らせ',
    date: '2025-03-10',
    body: '制作のご依頼・リニューアル相談など、まずはお気軽にお話を聞かせてください。',
    excerpt: '制作のご依頼・リニューアル相談など、まずはお気軽にお話を聞かせてください。',
  },
];

export function formatNewsDate(isoOrDate: string) {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate.replaceAll('-', '.');
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function normalizeTag(tag: unknown): NewsTag {
  const value = Array.isArray(tag) ? tag[0] : tag;
  return value === 'コラム' ? 'コラム' : 'お知らせ';
}

function normalizeNews(item: News & MicroCMSListContent): NewsItem {
  return {
    ...item,
    tag: normalizeTag(item.tag),
    title: item.title || '無題',
    body: item.body || '',
    date: item.date || item.publishedAt || '',
  };
}

export async function getNewsList(limit = 10): Promise<NewsItem[]> {
  const client = getClient();
  if (!client) return FALLBACK_NEWS.slice(0, limit);

  try {
    const res = await client.getList<News>({
      endpoint: 'news',
      queries: { limit, orders: '-date' },
    });
    return res.contents.length > 0
      ? res.contents.map(normalizeNews)
      : FALLBACK_NEWS.slice(0, limit);
  } catch {
    return FALLBACK_NEWS.slice(0, limit);
  }
}

export async function getNewsById(id: string): Promise<NewsItem | null> {
  const client = getClient();
  if (!client) {
    return FALLBACK_NEWS.find((n) => n.id === id) ?? null;
  }

  try {
    const item = await client.getListDetail<News>({ endpoint: 'news', contentId: id });
    return normalizeNews(item);
  } catch {
    return FALLBACK_NEWS.find((n) => n.id === id) ?? null;
  }
}
