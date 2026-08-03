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
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="text-forest-light text-xs font-bold tracking-[.2em] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="display-title text-ink mt-2 text-4xl font-bold text-balance sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="text-ink/70 mt-4 text-lg leading-8">{intro}</p>}
    </div>
  );
}
