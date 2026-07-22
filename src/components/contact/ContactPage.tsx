import { z } from 'zod';
import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';

const contactSchema = z.object({
  shopName: z.string().min(1, 'お店の名前を入力してください'),
  contactName: z.string().min(1, 'ご担当者名を入力してください'),
  email: z.string().email('正しいメールアドレスを入力してください'),
  phone: z.string().optional(),
  shopType: z.string().min(1, 'お店の種類を選択してください'),
  plan: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(1, 'ご相談内容を入力してください'),
});

type FormData = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof FormData, string>>;

const INITIAL: FormData = {
  shopName: '',
  contactName: '',
  email: '',
  phone: '',
  shopType: '',
  plan: '',
  budget: '',
  message: '',
};

const SHOP_TYPES = [
  '和食・割烹',
  '寿司・鮨',
  'ラーメン・麺料理',
  'イタリアン',
  'フレンチ',
  'ビストロ・ワインバー',
  'カフェ・コーヒー',
  'ベーカリー・パティスリー',
  '焼肉・鉄板焼',
  '居酒屋・バー',
  'その他',
];

const PLANS = [
  { id: 'ume', label: '梅プラン（15万円〜）', sub: 'スピード実装' },
  { id: 'take', label: '竹プラン（40万円〜）', sub: 'フルカスタム・おすすめ' },
  { id: 'undecided', label: 'まだ決めていない', sub: 'ご相談ください' },
];

const BUDGETS = ['〜20万円', '20〜40万円', '40〜80万円', '80万円以上', 'まだ未定'];

const FAQ = [
  {
    q: '制作期間はどのくらいですか？',
    a: '梅プランは約2〜4週間、竹プランは約6〜10週間が目安です。撮影の有無や素材の準備状況によって変わります。',
  },
  {
    q: '写真・文章は自分で用意が必要ですか？',
    a: '竹プランでは撮影ディレクションもサポートします。梅プランでも既存の写真活用やリライト支援が可能です。',
  },
  {
    q: '公開後の更新は自分でできますか？',
    a: 'はい。microCMSを使い、スマートフォンからメニューやお知らせを簡単に更新できる仕組みを整えます。',
  },
  {
    q: '飲食店以外でも依頼できますか？',
    a: '基本的に飲食店・食にまつわるお店に特化しています。まずはご相談ください。',
  },
];

interface ContactPageProps {
  initialPlan?: string;
  ssgformEndpoint?: string;
}

export default function ContactPage({
  initialPlan = '',
  ssgformEndpoint = '',
}: ContactPageProps) {
  const [form, setForm] = useState<FormData>({ ...INITIAL, plan: initialPlan });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const endpoint = useMemo(
    () => ssgformEndpoint || import.meta.env.PUBLIC_SSGFORM_ENDPOINT || '',
    [ssgformEndpoint],
  );

  const set =
    (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      setErrors((prev) => ({ ...prev, [k]: undefined }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormData;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    if (!endpoint) {
      setSubmitError('フォーム送信先が未設定です。管理者にお問い合わせください。');
      return;
    }

    setSubmitting(true);
    try {
      const body = new FormData();
      Object.entries(parsed.data).forEach(([key, value]) => {
        body.append(key, value ?? '');
      });

      const res = await fetch(endpoint, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error(`SSGform error: ${res.status}`);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError('送信に失敗しました。時間をおいて再度お試しください。');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all duration-200 form-input';
  const inputStyle = {
    backgroundColor: '#FDFBF7',
    borderColor: 'rgba(43,38,37,0.18)',
    color: '#2B2625',
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-36 text-center">
        <div
          className="mb-8 flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: '#B85A3E' }}
        >
          <Check size={28} style={{ color: '#FDFBF7' }} />
        </div>
        <h2 className="mb-5 font-serif text-2xl font-medium md:text-3xl" style={{ lineHeight: 1.78 }}>
          ありがとうございます。
        </h2>
        <p className="mb-10 max-w-[38ch] text-sm text-ink-soft md:text-base" style={{ lineHeight: 2 }}>
          お問い合わせを受け付けました。
          <br />
          2営業日以内にご連絡いたします。
          <br />
          しばらくお待ちください。
        </p>
        <a
          href="/"
          className="group inline-flex items-center gap-2 border-b border-ink pb-px text-sm text-ink transition-all duration-300 hover:gap-3"
          style={{ textDecoration: 'none' }}
        >
          トップページへ戻る
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    );
  }

  return (
    <div className="px-6 py-16 md:px-12 md:py-24">
      <style>{`
        .form-input:focus, .form-select:focus {
          border-color: #B85A3E !important;
          box-shadow: 0 0 0 3px rgba(184,90,62,0.12) !important;
        }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 md:grid-cols-[1fr_420px] md:gap-20">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-10">
              <h2 className="mb-6 border-b border-ink/10 pb-4 font-serif text-lg font-medium">
                01 — お店について
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs tracking-[0.04em] text-muted-foreground">
                    お店の名前 <span className="text-terracotta">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.shopName}
                    onChange={set('shopName')}
                    placeholder="例：割烹 山田"
                    className={inputClass}
                    style={inputStyle}
                    aria-invalid={!!errors.shopName}
                  />
                  {errors.shopName && <p className="mt-1 text-xs text-terracotta">{errors.shopName}</p>}
                </div>
                <div>
                  <label className="mb-2 block text-xs tracking-[0.04em] text-muted-foreground">
                    お店の種類 <span className="text-terracotta">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.shopType}
                      onChange={set('shopType')}
                      className={`${inputClass} form-select appearance-none`}
                      style={{ ...inputStyle, paddingRight: '2.5rem' }}
                    >
                      <option value="" disabled>
                        選択してください
                      </option>
                      {SHOP_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground"
                    />
                  </div>
                  {errors.shopType && <p className="mt-1 text-xs text-terracotta">{errors.shopType}</p>}
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="mb-6 border-b border-ink/10 pb-4 font-serif text-lg font-medium">
                02 — ご担当者の情報
              </h2>
              <div className="mb-4 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs text-muted-foreground">
                    ご担当者名 <span className="text-terracotta">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.contactName}
                    onChange={set('contactName')}
                    placeholder="例：山田 太郎"
                    className={inputClass}
                    style={inputStyle}
                  />
                  {errors.contactName && (
                    <p className="mt-1 text-xs text-terracotta">{errors.contactName}</p>
                  )}
                </div>
                <div>
                  <label className="mb-2 block text-xs text-muted-foreground">
                    お電話番号 <span className="text-[0.65rem] text-ink/35">任意</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="例：090-0000-0000"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs text-muted-foreground">
                  メールアドレス <span className="text-terracotta">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="例：info@yourshop.jp"
                  className={inputClass}
                  style={inputStyle}
                />
                {errors.email && <p className="mt-1 text-xs text-terracotta">{errors.email}</p>}
              </div>
            </div>

            <div className="mb-10">
              <h2 className="mb-6 border-b border-ink/10 pb-4 font-serif text-lg font-medium">
                03 — ご希望のプラン
              </h2>
              <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                {PLANS.map((p) => {
                  const selected = form.plan === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, plan: p.id }))}
                      className="relative rounded-xl border p-4 text-left transition-all duration-200"
                      style={{
                        backgroundColor: selected ? '#B85A3E' : '#FDFBF7',
                        borderColor: selected ? '#B85A3E' : 'rgba(43,38,37,0.18)',
                      }}
                    >
                      {p.id === 'take' && !selected && (
                        <span className="absolute -top-2 -right-2 rounded-full bg-ink px-2 py-0.5 text-[0.58rem] text-cream">
                          人気
                        </span>
                      )}
                      <p
                        className="mb-0.5 text-sm font-medium"
                        style={{ color: selected ? '#FDFBF7' : '#2B2625' }}
                      >
                        {p.label}
                      </p>
                      <p className="text-xs" style={{ color: selected ? 'rgba(253,251,247,0.7)' : '#7D6E68' }}>
                        {p.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
              <div>
                <label className="mb-2 block text-xs text-muted-foreground">ご予算の目安</label>
                <div className="relative">
                  <select
                    value={form.budget}
                    onChange={set('budget')}
                    className={`${inputClass} form-select appearance-none`}
                    style={{ ...inputStyle, paddingRight: '2.5rem' }}
                  >
                    <option value="">選択してください（任意）</option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="mb-6 border-b border-ink/10 pb-4 font-serif text-lg font-medium">
                04 — ご相談内容
              </h2>
              <label className="mb-2 block text-xs text-muted-foreground">
                お店のこだわりや、Webサイトへのご要望をご自由にどうぞ。
                <span className="text-terracotta"> *</span>
              </label>
              <textarea
                rows={7}
                value={form.message}
                onChange={set('message')}
                placeholder={`例：\n・2020年に開業した和食割烹です。\n・出汁へのこだわりをもっと伝えたい。`}
                className={`${inputClass} resize-none`}
                style={{ ...inputStyle, lineHeight: '1.9' }}
              />
              {errors.message && <p className="mt-1 text-xs text-terracotta">{errors.message}</p>}
            </div>

            <p className="mb-6 text-xs text-muted-foreground" style={{ lineHeight: 1.8 }}>
              送信いただいた情報は、制作のご相談目的のみに使用します。
              <a href="/privacy" className="ml-1 text-terracotta underline">
                プライバシーポリシー
              </a>
              をご確認ください。
            </p>

            {submitError && <p className="mb-4 text-sm text-terracotta">{submitError}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full px-10 py-4 text-sm font-medium text-cream transition-all duration-300 hover:opacity-88 disabled:opacity-60 md:w-auto"
              style={{ backgroundColor: '#B85A3E' }}
            >
              {submitting ? '送信中…' : '送信する'}
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </form>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-cream-deep p-8">
              <div className="mb-4 font-serif text-4xl leading-none text-gold" style={{ fontFamily: 'Georgia, serif' }}>
                "
              </div>
              <p className="mb-5 font-serif text-sm text-ink" style={{ lineHeight: 1.95 }}>
                まずはお店のことを教えてください。どんな料理を出しているか、どんな雰囲気のお店か、どんな想いで続けているか。その話の中に、Webサイトのすべてが詰まっています。
              </p>
              <div className="flex items-center gap-3">
                <div className="h-px w-6 bg-terracotta" />
                <span className="text-xs uppercase tracking-[0.18em] text-terracotta">koshirae</span>
              </div>
            </div>

            <div className="rounded-2xl border border-ink/12 bg-cream p-8">
              <p className="mb-6 text-xs uppercase tracking-[0.18em] text-terracotta">ご相談の流れ</p>
              <div className="space-y-5">
                {[
                  { step: '01', title: 'フォーム送信', desc: 'このページからお送りください' },
                  { step: '02', title: 'ヒアリング', desc: '2営業日以内にご連絡・日程調整' },
                  { step: '03', title: 'お見積り', desc: 'ご要望をもとに無料でご提案' },
                  { step: '04', title: '制作スタート', desc: 'ご納得いただけたらはじめます' },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <span className="mt-0.5 shrink-0 text-xs font-medium tracking-[0.04em] text-terracotta">
                      {item.step}
                    </span>
                    <div>
                      <p className="mb-0.5 font-serif text-sm font-medium text-ink">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/12 bg-cream">
              <p className="px-7 pt-7 pb-4 text-xs uppercase tracking-[0.18em] text-terracotta">よくある質問</p>
              {FAQ.map((item, i) => (
                <div key={item.q} className="border-t border-ink/8">
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 px-7 py-4 text-left transition-colors duration-200 hover:bg-panel"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-serif text-sm font-medium text-ink" style={{ lineHeight: 1.7 }}>
                      {item.q}
                    </span>
                    <ChevronDown
                      size={15}
                      className={`mt-0.5 shrink-0 text-terracotta transition-transform duration-300 ${
                        openFaq === i ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-7 pb-5">
                      <p className="text-sm text-ink-soft" style={{ lineHeight: 1.9 }}>
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
