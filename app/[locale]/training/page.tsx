import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import PageHero from '@/components/sections/PageHero';
import StepsList from '@/components/sections/StepsList';
import SimpleChecklist from '@/components/sections/SimpleChecklist';
import CTASection from '@/components/sections/CTASection';
import { createPageMetadata } from '@/lib/metadata';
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
    pathname: 'training',
    title:
      locale === 'de'
        ? 'Ausbildung | LSG Paderborn Redesign'
        : 'Training | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Strukturierte Ausbildungsseite für einen modernen bilingualen Luftsport-Webauftritt.'
        : 'Structured training page for a modern bilingual aviation website.',
  });
}

export default async function TrainingPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.trainingPage;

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

      <StepsList
        title={page.overview.title}
        text={page.overview.text}
        steps={page.overview.steps}
      />

      <SimpleChecklist
        title={page.highlights.title}
        items={page.highlights.items}
      />

      <CTASection
        locale={locale}
        title={
          locale === 'de'
            ? 'Interesse an der Ausbildung?'
            : 'Interested in training?'
        }
        text={
          locale === 'de'
            ? 'Ein moderner Webauftritt sollte den Weg zur ersten Anfrage so einfach wie möglich machen.'
            : 'A modern web presence should make the path to the first inquiry as simple as possible.'
        }
        primaryLabel={locale === 'de' ? 'Kontakt aufnehmen' : 'Get in touch'}
        primaryHref="/contact"
        secondaryLabel={
          locale === 'de' ? 'Schnupperflüge ansehen' : 'View trial flights'
        }
        secondaryHref="/trial-flights"
      />
    </main>
  );
}