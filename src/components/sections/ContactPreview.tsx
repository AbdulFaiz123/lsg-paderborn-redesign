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
    primaryCta: string;
    secondaryCta: string;
  };
};

export default function ContactPreview({ locale, content }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 md:p-12">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            text={content.text}
          />

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={`/${locale}/contact`}>
              {content.primaryCta}
            </Button>

            <Button href="#" variant="secondary">
              {content.secondaryCta}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}