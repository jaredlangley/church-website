'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { NavigationItem } from '@/modules/public-site';
export function SiteNavigation({
  items,
}: {
  items: readonly NavigationItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  return (
    <nav aria-label="Primary navigation">
      <button
        ref={buttonRef}
        type="button"
        className="min-h-11 rounded-full border border-white/30 px-4 py-2 text-xs font-bold tracking-[.16em] text-white uppercase lg:hidden"
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul
        id="primary-menu"
        className={`${open ? 'flex' : 'hidden'} bg-forest absolute inset-x-0 top-full flex-col gap-1 border-t border-white/15 p-5 shadow-2xl lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
              className={`after:bg-brand-primary relative block rounded-full px-3 py-2 text-[13px] font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:transition-transform hover:text-white hover:after:scale-x-100 ${isCurrent(item.href) ? 'text-white after:scale-x-100' : 'text-white/70'}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
