'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Locale } from '@/lib/i18n';

type Item = {
  label: string;
  href: string;
};

type Props = {
  locale: Locale;
  items: Item[];
};

export default function MobileNav({ locale, items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800"
      >
        Menu
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3 text-sm text-slate-700 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}