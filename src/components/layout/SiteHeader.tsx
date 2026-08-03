import Link from 'next/link';
import { primaryNavigation, siteSettings } from '@/modules/public-site';
import { Container } from './Container';
import { SiteNavigation } from './SiteNavigation';
export function SiteHeader() {
  return (
    <header className="bg-forest/95 sticky top-0 z-50 border-b border-white/10 backdrop-blur">
      <Container className="relative flex min-h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-white no-underline"
          aria-label={`${siteSettings.name} home`}
        >
          <span
            aria-hidden="true"
            className="border-gold/70 text-gold grid size-10 place-items-center rounded-full border font-serif text-xl"
          >
            ✦
          </span>
          <span className="display-title text-xl font-bold">
            {siteSettings.shortName}
          </span>
        </Link>
        <SiteNavigation items={primaryNavigation} />
      </Container>
    </header>
  );
}
