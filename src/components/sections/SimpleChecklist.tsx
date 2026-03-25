import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

type Props = {
  title: string;
  items: string[];
};

export default function SimpleChecklist({ title, items }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <SectionHeading title={title} />

        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}