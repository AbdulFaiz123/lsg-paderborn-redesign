import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { Locale } from '@/lib/i18n';

type Stat = {
  value: string;
  label: string;
};

type Props = {
  locale: Locale;
  content: {
    eyebrow: string;
    title: string;
    text: string;
    stats: Stat[];
    cta: string;
  };
};

export default function ClubPreview({ locale, content }: Props) {
  return (
    <section className="border-y border-slate-200 bg-slate-900 text-white">
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
       <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            text={content.text}
            theme="dark"
        /> 
          <div className="grid gap-4 sm:grid-cols-3">
            {content.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-3xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Button href={`/${locale}/club`} variant="secondary">
            {content.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}