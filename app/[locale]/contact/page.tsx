import { notFound } from 'next/navigation';
import { getDictionary } from '@/lib/getDictionary';
import { isValidLocale, Locale } from '@/lib/i18n';
import { createPageMetadata } from '@/lib/metadata';
import PageHero from '@/components/sections/PageHero';
import SimpleChecklist from '@/components/sections/SimpleChecklist';
import Container from '@/components/ui/Container';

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
    pathname: 'contact',
    title:
      locale === 'de'
        ? 'Kontakt | LSG Paderborn Redesign'
        : 'Contact | LSG Paderborn Redesign',
    description:
      locale === 'de'
        ? 'Kontaktieren Sie uns - ein klarer und professioneller Weg zu LSG Paderborn.'
        : 'Get in touch - a clear and professional entry point to LSG Paderborn.',
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const page = dict.contactPage;

  return (
    <main>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <SimpleChecklist
        title={page.info.title}
        items={page.info.items}
      />

      <section className="bg-slate-50">
        <Container className="py-20 md:py-28">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                {page.form.title}
              </h2>

              <div className="mt-6 grid gap-4">
                <input
                  type="text"
                  placeholder={page.form.nameLabel}
                  className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500"
                />
                <input
                  type="email"
                  placeholder={page.form.emailLabel}
                  className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500"
                />
                <textarea
                  placeholder={page.form.messageLabel}
                  rows={6}
                  className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-500"
                />
                <button className="w-fit rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:opacity-90">
                  {page.form.submitButton}
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                {page.locationSection.title}
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                <p>{page.locationSection.description}</p>

                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500">
                  {page.locationSection.mapPlaceholder}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}