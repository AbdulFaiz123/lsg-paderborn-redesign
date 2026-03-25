import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CTASection({
  locale,
  title,
  text,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 md:p-12">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            {title}
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            {text}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={`/${locale}${primaryHref}`}>{primaryLabel}</Button>

            {secondaryLabel && secondaryHref ? (
              <Button href={`/${locale}${secondaryHref}`} variant="secondary">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}