import Link from 'next/link';
import Container from '@/components/ui/Container';
import { Locale } from '@/lib/i18n';

type Item = {
  label: string;
  href: string;
};

type Props = {
  locale: Locale;
  title: string;
  items: Item[];
};

export default function QuickLinks({ locale, title, items }: Props) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <Container className="py-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {title}
          </h2>

          <div className="flex flex-wrap gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}