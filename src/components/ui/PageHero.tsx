import { Container } from '@/components/layout/Container';
export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="surface-grid bg-forest py-20 text-white sm:py-24">
      <Container>
        <p className="text-gold text-sm font-bold tracking-[.22em] uppercase">
          {eyebrow}
        </p>
        <h1 className="display-title mt-4 max-w-4xl text-5xl leading-[1.03] font-bold text-balance sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
          {intro}
        </p>
      </Container>
    </section>
  );
}
