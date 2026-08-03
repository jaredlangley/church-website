const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function assertUniqueSlugs(
  records: readonly Readonly<{ id: string; slug: string }>[],
  label: string,
): void {
  const ids = new Set<string>();
  const slugs = new Set<string>();

  records.forEach((record) => {
    if (!record.id || ids.has(record.id)) {
      throw new Error(`${label} records must have unique non-empty IDs.`);
    }
    if (!slugPattern.test(record.slug) || slugs.has(record.slug)) {
      throw new Error(`${label} records must have unique kebab-case slugs.`);
    }
    ids.add(record.id);
    slugs.add(record.slug);
  });
}
