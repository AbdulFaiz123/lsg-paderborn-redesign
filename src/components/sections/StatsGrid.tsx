import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

type Item = {
  value: string;
  label: string;
};

type Props = {
  title: string;
  items: Item[];
};

export default function StatsGrid({ title, items }: Props) {
  return (
    <section className="border-y border-slate-200 bg-slate-900 text-white">
      <Container className="py-20 md:py-28">
        <SectionHeading title={title} theme="dark" />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <p className="text-2xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-2 text-sm text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}