import Link from 'next/link';
import Image from 'next/image';
import ecclesiaLogo from '../../../ai/assets/logo.png';
import { primaryNavigation, siteSettings } from '@/modules/public-site';
import { Container } from './Container';
import { SiteNavigation } from './SiteNavigation';
export function SiteHeader() {
  return (
    <header className="bg-forest/90 sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <Container className="relative flex min-h-24 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-white no-underline"
          aria-label={`${siteSettings.name} home`}
        >
          <Image
            src={ecclesiaLogo}
            alt=""
            aria-hidden="true"
            className="h-16 w-auto drop-shadow-[0_8px_18px_rgba(0,0,0,.25)]"
            sizes="64px"
            priority
          />
          <span className="hidden sm:block">
            <span className="block text-[10px] font-bold tracking-[.26em] text-white/55 uppercase">
              Kingdom Community
            </span>
            <span className="display-title block text-2xl font-bold">
              {siteSettings.shortName}
            </span>
          </span>
        </Link>
        <SiteNavigation items={primaryNavigation} />
      </Container>
    </header>
  );
}
