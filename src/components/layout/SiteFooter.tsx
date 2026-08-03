import Link from 'next/link';
import { primaryNavigation, siteSettings } from '@/modules/public-site';
import { Container } from './Container';
export function SiteFooter() {
  return (
    <footer className="bg-ink py-14 text-white">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="display-title text-2xl font-bold">
            {siteSettings.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">
            {siteSettings.description}
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-gold text-sm font-bold tracking-widest uppercase">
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
            <h2 className="text-gold text-sm font-bold tracking-widest uppercase">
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
        <p className="border-t border-white/10 pt-6 text-xs text-white/50 lg:col-span-2">
          © {new Date().getFullYear()} {siteSettings.name}. Placeholder website
          content pending approval.
        </p>
      </Container>
    </footer>
  );
}
