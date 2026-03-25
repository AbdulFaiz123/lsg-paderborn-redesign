import Container from '@/components/ui/Container';

type Props = {
  eyebrow: string;
  title: string;
  text: string;
};

export default function PageHero({ eyebrow, title, text }: Props) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <Container className="py-20 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {eyebrow}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {text}
          </p>
        </div>
      </Container>
    </section>
  );
}