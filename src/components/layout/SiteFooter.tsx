import Link from 'next/link';
import { primaryNavigation, siteSettings } from '@/modules/public-site';
import { Container } from './Container';
export function SiteFooter() {
  return (
    <footer className="bg-ink relative overflow-hidden py-20 text-white">
      <div
        aria-hidden="true"
        className="border-brand-primary/20 absolute -right-24 -bottom-48 size-96 rounded-full border"
      />
      <Container className="relative grid gap-14 lg:grid-cols-[1.1fr_1.9fr]">
        <div>
          <p className="display-title max-w-md text-4xl leading-tight font-bold">
            {siteSettings.name}
          </p>
          <p className="mt-5 max-w-sm text-base leading-7 text-white/65">
            {siteSettings.description}
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold tracking-[.2em] text-white uppercase">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-sm text-white/70 hover:text-white"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-[.2em] text-white uppercase">
              Contact
            </h2>
            <address className="mt-4 space-y-2 text-sm text-white/70 not-italic">
              <p>{siteSettings.email}</p>
              <p>{siteSettings.phone}</p>
              {siteSettings.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>
        </div>
        <p className="border-t border-white/10 pt-8 text-xs tracking-wide text-white/50 lg:col-span-2">
          © {new Date().getFullYear()} {siteSettings.name}. Placeholder website
          content pending approval.
        </p>
      </Container>
    </footer>
  );
}
