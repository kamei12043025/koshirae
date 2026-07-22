import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'コンセプト', en: 'Concept', anchor: 'concept' },
  { label: 'お悩み', en: 'Concerns', anchor: 'concerns' },
  { label: '制作の流れ', en: 'Process', anchor: 'works' },
  { label: 'プラン', en: 'Plan', anchor: 'plan' },
  { label: 'お知らせ', en: 'News', anchor: 'news' },
];

function LogoMark({ height = 30 }: { height?: number }) {
  const color = '#2B2625';
  const accentColor = '#B85A3E';
  return (
    <div className="inline-flex items-center gap-2.5" aria-label="koshirae">
      <svg
        width={height}
        height={height}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="14.5" stroke={color} strokeWidth="1" opacity="0.35" />
        <circle cx="22" cy="10" r="1.5" fill={accentColor} opacity="0.85" />
        <line x1="11" y1="9" x2="11" y2="23" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="11" y1="16" x2="21" y2="9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="14" y1="18.5" x2="21" y2="23" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span
        className="font-serif font-medium leading-none tracking-[0.04em]"
        style={{ color, fontSize: height * 0.56 }}
      >
        koshirae
      </span>
    </div>
  );
}

interface NavProps {
  pathname?: string;
}

export default function Nav({ pathname = '/' }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const href = (anchor: string) => (isHome ? `#${anchor}` : `/#${anchor}`);
  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          solid ? 'py-4' : 'py-5'
        }`}
        style={{
          backgroundColor: solid ? 'rgba(253,251,247,0.95)' : 'transparent',
          backdropFilter: solid ? 'blur(16px)' : 'none',
          borderBottom: '1px solid',
          borderColor: solid ? 'rgba(43,38,37,0.09)' : 'rgba(43,38,37,0)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          <a href="/" style={{ textDecoration: 'none' }}>
            <LogoMark height={30} />
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="メインナビゲーション">
            {NAV_LINKS.map((link) => (
              <a
                key={link.en}
                href={href(link.anchor)}
                className="group flex flex-col items-center gap-0.5 transition-opacity duration-200 hover:opacity-50"
                style={{ textDecoration: 'none' }}
              >
                <span className="font-serif text-sm tracking-[0.02em] text-ink">{link.label}</span>
                <span className="text-[0.6rem] uppercase tracking-[0.16em] text-terracotta">
                  {link.en}
                </span>
              </a>
            ))}
          </nav>

          <a
            href="/contact"
            className="hidden rounded-full px-5 py-2.5 font-serif text-sm transition-opacity duration-200 hover:opacity-85 md:block"
            style={{ backgroundColor: '#B85A3E', color: '#FDFBF7', textDecoration: 'none' }}
          >
            お店の相談をする
          </a>

          <button
            type="button"
            className="p-1 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col px-8"
          style={{ backgroundColor: '#FDFBF7' }}
          role="dialog"
          aria-modal="true"
          aria-label="モバイルメニュー"
        >
          <div className="flex items-center justify-between py-5">
            <LogoMark height={28} />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="閉じる">
              <X size={22} style={{ color: '#2B2625' }} />
            </button>
          </div>

          <div className="mb-8 h-px w-full" style={{ backgroundColor: 'rgba(43,38,37,0.1)' }} />

          <nav className="flex flex-1 flex-col gap-0">
            {NAV_LINKS.map((link) => (
              <a
                key={link.en}
                href={href(link.anchor)}
                className="flex items-baseline justify-between border-b py-5"
                style={{ borderColor: 'rgba(43,38,37,0.08)', textDecoration: 'none' }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="font-serif text-2xl font-medium text-ink">{link.label}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-terracotta">{link.en}</span>
              </a>
            ))}
          </nav>

          <div className="pt-8 pb-10">
            <a
              href="/contact"
              className="block w-full rounded-full py-4 text-center font-serif text-base"
              style={{ backgroundColor: '#B85A3E', color: '#FDFBF7', textDecoration: 'none' }}
              onClick={() => setMenuOpen(false)}
            >
              お店の相談をする
            </a>
          </div>
        </div>
      )}
    </>
  );
}
