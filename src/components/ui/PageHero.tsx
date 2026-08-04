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
    <section className="surface-grid bg-forest relative overflow-hidden py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="from-brand-primary/15 absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 right-[8%] size-52 rounded-full border border-white/10 sm:size-80"
      />
      <Container className="relative">
        <p className="text-sm font-bold tracking-[.24em] text-white/65 uppercase">
          {eyebrow}
        </p>
        <h1 className="display-title reveal-up mt-5 max-w-5xl text-5xl leading-[.98] font-bold text-balance sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="reveal-up-delay mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
          {intro}
        </p>
      </Container>
    </section>
  );
}
