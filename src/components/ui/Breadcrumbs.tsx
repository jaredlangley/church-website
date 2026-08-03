import Link from 'next/link';
export function Breadcrumbs({
  current,
  parent,
}: {
  current: string;
  parent?: { label: string; href: string };
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-ink/60 mb-8 text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-forest">
            Home
          </Link>
        </li>
        {parent && (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={parent.href} className="hover:text-forest">
                {parent.label}
              </Link>
            </li>
          </>
        )}
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
