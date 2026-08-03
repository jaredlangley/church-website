import type { ContentSection } from '@/modules/public-site';
export function ContentSections({
  sections,
}: {
  sections: readonly ContentSection[];
}) {
  return (
    <div className="border-ink/10 bg-ink/10 grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2">
      {sections.map((section) => (
        <section key={section.heading} className="bg-paper p-7 sm:p-9">
          <h2 className="display-title text-2xl font-bold">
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
