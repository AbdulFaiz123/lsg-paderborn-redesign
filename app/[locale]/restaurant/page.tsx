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
    pathname: 'restaurant',
    title:
      locale === 'de'
        ? 'Restaurant | LSG Paderborn Redesign'
        : 'Restaurant | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Ein Treffpunkt mit Ausblick auf den Flugplatz - Restaurant am Flugplatz Paderborn.'
        : 'A meeting place with a view of the airfield - restaurant at Paderborn airfield.',
  });
}

export default async function RestaurantPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.restaurantPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />
      <PageImage
        src="/images/restaurant.jpg"
        alt="Restaurant with airfield view"
      />

      <TextWithCard
        title={page.intro.title}
        text={page.intro.text}
        cardTitle={page.intro.cardTitle}
        cardContent={
          <p>{page.intro.cardContent}</p>
        }
      />

      <InfoGrid
        title={page.features.title}
        items={page.features.items}
      />
    </main>
  );
}