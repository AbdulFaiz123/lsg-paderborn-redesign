import Image from 'next/image';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { Locale } from '@/lib/i18n';


type Props = {
  locale: Locale;
  content: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };
};

export default function AboutPreview({ locale, content }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            text={content.text}
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
            <div className="p-4">
              <p className="text-sm leading-7 text-slate-600">
                This section can later include a short history, the role of the
                airfield, club identity and a stronger trust-building message for
                visitors, students and future members.
              </p>

              <div className="mt-6">
                <Button href={`/${locale}/about`} variant="secondary">
                  {content.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}