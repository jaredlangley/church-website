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
    <article className="group border-ink/10 bg-paper relative flex h-full flex-col rounded-2xl border p-7 shadow-[0_10px_35px_rgba(23,36,34,.06)] transition-transform hover:-translate-y-1">
      <p className="text-forest-light text-xs font-bold tracking-[.18em] uppercase">
        {eyebrow}
      </p>
      <h2 className="display-title mt-3 text-2xl font-bold">
        <Link
          href={href}
          className="group-hover:text-forest after:absolute after:inset-0"
        >
          {title}
        </Link>
      </h2>
      {meta && <p className="text-ink/55 mt-3 text-sm font-semibold">{meta}</p>}
      <p className="text-ink/70 mt-4 flex-1 leading-7">{summary}</p>
      <span aria-hidden="true" className="text-forest mt-6 font-bold">
        Learn more →
      </span>
    </article>
  );
}
