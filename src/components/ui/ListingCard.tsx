import Link from 'next/link';
export function ListingCard({
  href,
  eyebrow,
  title,
  summary,
  meta,
}: {
  href: string;
  eyebrow: string;
  title: string;
  summary: string;
  meta?: string | undefined;
}) {
  return (
    <article className="group bg-paper border-ink/15 relative flex h-full min-h-80 flex-col overflow-hidden border-t p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(31,41,55,.10)] sm:p-10">
      <span
        aria-hidden="true"
        className="bg-brand-primary absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
      />
      <p className="text-forest-light text-[11px] font-bold tracking-[.2em] uppercase">
        {eyebrow}
      </p>
      <h2 className="display-title mt-5 text-3xl leading-tight font-bold">
        <Link
          href={href}
          className="group-hover:text-brand-primary after:absolute after:inset-0"
        >
          {title}
        </Link>
      </h2>
      {meta && <p className="text-ink/55 mt-3 text-sm font-semibold">{meta}</p>}
      <p className="text-ink/70 mt-4 flex-1 leading-7">{summary}</p>
      <span
        aria-hidden="true"
        className="text-ink mt-8 text-sm font-bold tracking-wide"
      >
        Explore{' '}
        <span className="inline-block transition-transform group-hover:translate-x-2">
          →
        </span>
      </span>
    </article>
  );
}
