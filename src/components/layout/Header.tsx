import Link from 'next/link';
import { Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/getDictionary';
import { getNavigation } from '@/lib/navigation';
import LocaleSwitcher from './LocaleSwitcher';
import MobileNav from './MobileNav';

type Props = {
  locale: Locale;
  variant?: 'default' | 'transparent';
};

export default function Header({ locale, variant = 'default' }: Props) {
  const dict = getDictionary(locale);
  const navItems = getNavigation(locale, dict);

  const isTransparent = variant === 'transparent';

  return (
    <header
      className={`sticky top-0 z-50 ${
        isTransparent
          ? 'bg-transparent border-transparent absolute left-0 right-0'
          : 'border-b border-slate-200 bg-white/95 backdrop-blur'
      }`}
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href={`/${locale}`} className="flex flex-col leading-none">
          <span
            className={`text-lg font-semibold tracking-tight ${
              isTransparent ? 'text-white' : 'text-slate-900'
            }`}
          >
            LSG Paderborn
          </span>
          <span
            className={`mt-1 text-xs uppercase tracking-[0.16em] ${
              isTransparent ? 'text-white/70' : 'text-slate-500'
            }`}
          >
            Redesign Concept
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition ${
                isTransparent
                  ? 'text-white/85 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LocaleSwitcher locale={locale} />
          <MobileNav locale={locale} items={navItems} />
        </div>
      </div>
    </header>
  );
}