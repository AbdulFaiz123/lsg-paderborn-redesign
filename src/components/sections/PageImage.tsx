import Image from 'next/image';
import Container from '@/components/ui/Container';

type Props = {
  src: string;
  alt: string;
};

export default function PageImage({ src, alt }: Props) {
  return (
    <section className="bg-white">
      <Container className="py-10 md:py-14">
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={900}
            className="h-[300px] w-full object-cover md:h-[420px]"
          />
        </div>
      </Container>
    </section>
  );
}