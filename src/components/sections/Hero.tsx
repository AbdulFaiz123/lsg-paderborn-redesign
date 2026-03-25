import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  content: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
};

export default function Hero({ locale, content }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              {content.eyebrow}
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
              {content.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {content.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={`/${locale}/trial-flights`}>
                {content.primaryCta}
              </Button>

              <Button href={`/${locale}/training`} variant="secondary">
                {content.secondaryCta}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
            <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/hero-airfield.jpg"
              >
              <source src="/videos/hero-airfield.mp4" type="video/mp4" />
            </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />

              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white backdrop-blur">
                EDLR · Paderborn-Haxterberg
              </div>

              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
                <p className="text-sm font-medium text-white">
                  Modern redesign concept with original on-site atmosphere
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}