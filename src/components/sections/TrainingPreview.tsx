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
    bullets: string[];
    cta: string;
  };
};

export default function TrainingPreview({ locale, content }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            text={content.text}
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
            <Image
              src="/images/trial-flights.png"
              alt="Flight training preview"
              width={1400}
              height={1000}
              className="h-[240px] w-full object-cover"
            />

            <div className="p-8">
              <ul className="space-y-4">
                {content.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-7 text-slate-700">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href={`/${locale}/training`}>{content.cta}</Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}