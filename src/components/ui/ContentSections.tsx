import type { ContentSection } from '@/modules/public-site';
export function ContentSections({
  sections,
}: {
  sections: readonly ContentSection[];
}) {
  return (
    <div className="grid gap-0 md:grid-cols-2">
      {sections.map((section) => (
        <section
          key={section.heading}
          className="border-ink/10 bg-paper border-t p-8 sm:p-12"
        >
          <h2 className="display-title text-3xl leading-tight font-bold">
            {section.heading}
          </h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="text-ink/70 mt-4 leading-7">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
