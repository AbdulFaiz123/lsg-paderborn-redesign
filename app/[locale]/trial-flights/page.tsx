import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import TextWithCard from '@/components/sections/TextWithCard';
import StepsList from '@/components/sections/StepsList';
import SimpleChecklist from '@/components/sections/SimpleChecklist';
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
    pathname: 'trial-flights',
    title:
      locale === 'de'
        ? 'Schnupperflüge | LSG Paderborn Redesign'
        : 'Trial Flights | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Der einfachste Einstieg in die Faszination des Fliegens - Schnupperflüge bei LSG Paderborn.'
        : 'The easiest entry into the fascination of flying - trial flights at LSG Paderborn.',
  });
}

export default async function TrialFlightsPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.trialFlightsPage;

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

      <StepsList
        title={page.steps.title}
        text={page.steps.text}
        steps={page.steps.items}
      />

      <SimpleChecklist
        title={page.highlights.title}
        items={page.highlights.items}
      />
    </main>
  );
}