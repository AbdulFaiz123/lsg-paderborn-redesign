import Link from 'next/link';
import { Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/getDictionary';
import { getNavigation } from '@/lib/navigation';

type Props = {
  locale: Locale;
};

export default function Footer({ locale }: Props) {
  const dict = getDictionary(locale);
  const navItems = getNavigation(locale, dict);

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight text-slate-900">
            LSG Paderborn
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
            A modern bilingual redesign concept for a local aviation
            organization in Paderborn, built with Next.js, TypeScript and
            Tailwind CSS.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Navigation
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {navItems.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-600 transition hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
            Project
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <span>Next.js App Router</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
            <span>Vercel Deployment</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Portfolio redesign concept</p>

          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-900">
              Impressum
            </Link>
            <Link href="#" className="hover:text-slate-900">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}