import { ReactNode } from 'react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

type Props = {
  title: string;
  text: string;
  cardTitle: string;
  cardContent: ReactNode;
};

export default function TextWithCard({
  title,
  text,
  cardTitle,
  cardContent,
}: Props) {
  return (
    <section className="bg-slate-50">
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <SectionHeading title={title} text={text} />

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">
              {cardTitle}
            </h3>
            <div className="mt-4 text-sm leading-7 text-slate-600">
              {cardContent}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}