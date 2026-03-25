import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import TextWithCard from '@/components/sections/TextWithCard';
import InfoGrid from '@/components/sections/InfoGrid';
import PageImage from '@/components/sections/PageImage';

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
    pathname: 'about',
    title:
      locale === 'de'
        ? 'Über uns | LSG Paderborn Redesign'
        : 'About | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Luftsport mit lokaler Identität und offener Gemeinschaft - die LSG Paderborn stellt sich vor.'
        : 'Aviation with local identity and open community - LSG Paderborn presents itself.',
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.aboutPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />
       <PageImage
             src="/images/trial-flights.png"
             alt="Trial flight experience"
           />
      <TextWithCard
        title={page.intro.title}
        text={page.intro.text}
        cardTitle={page.intro.cardTitle}
        cardContent={
          <p>{page.intro.cardContent}</p>
        }
      />

      <InfoGrid title={page.values.title} items={page.values.items} />
    </main>
  );
}