export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="editorial-rule max-w-3xl">
      {eyebrow && (
        <p className="text-forest-light text-xs font-bold tracking-[.22em] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="display-title text-ink mt-3 text-5xl leading-[1.02] font-bold text-balance sm:text-6xl">
        {title}
      </h2>
      {intro && <p className="text-ink/70 mt-4 text-lg leading-8">{intro}</p>}
    </div>
  );
}
