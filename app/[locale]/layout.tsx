import { notFound } from 'next/navigation';
import { ReactNode } from 'react';
import { isValidLocale, locales } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import "../globals.css";
type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <div className="flex min-h-screen flex-col">
          {/* default header, homepage will override */}
          <Header locale={locale} />
          <div className="flex-1">{children}</div>
          <Footer locale={locale} />
        </div>
      </body>
    </html>
  );
}