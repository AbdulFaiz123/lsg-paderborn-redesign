'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
};

export default function LocaleSwitcher({ locale }: Props) {
  const pathname = usePathname();

  const segments = pathname.split('/').filter(Boolean);
  const currentPathWithoutLocale = segments.slice(1).join('/');
  const nextLocale = locale === 'de' ? 'en' : 'de';

  const href = `/${nextLocale}${currentPathWithoutLocale ? `/${currentPathWithoutLocale}` : ''}`;

  return (
    <Link
      href={href}
      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
    >
      {nextLocale.toUpperCase()}
    </Link>
  );
}