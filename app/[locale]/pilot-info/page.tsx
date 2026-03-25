import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import SimpleChecklist from '@/components/sections/SimpleChecklist';
import Container from '@/components/ui/Container';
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
    pathname: 'pilot-info',
    title:
      locale === 'de'
        ? 'Piloteninfo | LSG Paderborn Redesign'
        : 'Pilot Info | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Wichtige Informationen für Piloten - Wetter, Webcam und Platzinformationen.'
        : 'Important information for pilots - weather, webcam and airfield details.',
  });
}

export default async function PilotInfoPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.pilotInfoPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />
      <PageImage
        src="/images/hero-airfield.jpg"
        alt="Pilot information and flight operations"
      />

      <SimpleChecklist title={page.info.title} items={page.info.items} />

      <section className="bg-slate-50">
        <Container className="py-20 md:py-28">
          <div className="rounded-3xl border border-slate-200 bg-white p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              {page.quickAccess.title}
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {page.quickAccess.links.map((link) => (
                <span
                  key={link}
                  className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}