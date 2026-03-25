import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import TextWithCard from '@/components/sections/TextWithCard';
import StatsGrid from '@/components/sections/StatsGrid';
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
    pathname: 'club',
    title:
      locale === 'de'
        ? 'Verein | LSG Paderborn Redesign'
        : 'Club | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Vereinsleben, Engagement und Begeisterung für die Luftfahrt - mehr als nur Flugbetrieb.'
        : 'Club life, commitment and enthusiasm for aviation - more than just flying operations.',
  });
}

export default async function ClubPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.clubPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />
            
      <PageImage
        src="/images/club-community.jpg"
        alt="Club community and aviation activities"
      />


      <TextWithCard
        title={page.intro.title}
        text={page.intro.text}
        cardTitle={page.intro.cardTitle}
        cardContent={
          <p>{page.intro.cardContent}</p>
        }
      />

      <StatsGrid
        title={page.stats.title}
        items={page.stats.items}
      />
    </main>
  );
}