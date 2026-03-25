import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import HomeHeroVideo from '@/components/sections/HomeHeroVideo';
import QuickLinks from '@/components/sections/QuickLinks';
import AboutPreview from '@/components/sections/AboutPreview';
import ActivitiesGrid from '@/components/sections/ActivitiesGrid';
import TrainingPreview from '@/components/sections/TrainingPreview';
import ClubPreview from '@/components/sections/ClubPreview';
import ContactPreview from '@/components/sections/ContactPreview';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <>
      {/* Transparent header for homepage */}
      {/* <Header locale={locale} variant="transparent" /> */}

      <main>
        <HomeHeroVideo locale={locale} content={dict.home.hero} />

        <QuickLinks
          locale={locale}
          title={dict.home.quickLinks.title}
          items={dict.home.quickLinks.items}
        />

        <AboutPreview locale={locale} content={dict.home.about} />
        <ActivitiesGrid content={dict.home.activities} />
        <TrainingPreview locale={locale} content={dict.home.training} />
        <ClubPreview locale={locale} content={dict.home.club} />
        <ContactPreview locale={locale} content={dict.home.contact} />
      </main>
    </>
  );
}