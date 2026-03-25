import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

type Item = {
  title: string;
  text: string;
};

type Props = {
  title: string;
  items: Item[];
};

export default function InfoGrid({ title, items }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-20 md:py-28">
        <SectionHeading title={title} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6"
            >
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}