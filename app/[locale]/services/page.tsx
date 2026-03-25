import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import InfoGrid from '@/components/sections/InfoGrid';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  return createPageMetadata({
    locale: locale as Locale,
    pathname: 'services',
    title:
      locale === 'de'
        ? 'Flugbetrieb | LSG Paderborn Redesign'
        : 'Flying | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Fliegerische Bereiche übersichtlich erklärt - Segelflug, Motorflug, Ultraleicht und mehr.'
        : 'Flying areas explained clearly - Gliding, powered flight, ultralight and more.',
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.servicesPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <InfoGrid
        title={page.sectionsTitle}
        items={page.items}
      />
    </main>
  );
}