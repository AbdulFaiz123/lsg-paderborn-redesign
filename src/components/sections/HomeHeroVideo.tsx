import Button from '@/components/ui/Button';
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

export default function HomeHeroVideo({ locale, content }: Props) {
  return (
    <section className="relative h-[88vh] min-h-[620px] w-full overflow-hidden">
      <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-airfield.jpg"
        >
          <source src="/videos/hero-airfield.mp4" type="video/mp4" />
        </video>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Gradient bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
          {content.eyebrow}
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
          {content.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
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
    </section>
  );
}