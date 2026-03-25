import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

type Props = {
  title: string;
  text: string;
  steps: string[];
};

export default function StepsList({ title, text, steps }: Props) {
  return (
    <section className="bg-slate-50">
      <Container className="py-20 md:py-28">
        <SectionHeading title={title} text={text} />

        <div className="mt-12 grid gap-4">
          {steps.map((step, index) => (
            <div
              key={step}
              className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                {index + 1}
              </div>

              <p className="pt-1 text-sm leading-7 text-slate-700">{step}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}