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
        className="rounded-md border border-white/30 px-3 py-2 text-sm font-bold text-white lg:hidden"
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul
        id="primary-menu"
        className={`${open ? 'flex' : 'hidden'} bg-forest absolute inset-x-0 top-full flex-col gap-1 border-t border-white/15 p-5 shadow-xl lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:border-0 lg:p-0 lg:shadow-none`}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrent(item.href) ? 'page' : undefined}
              className={`block rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 hover:text-white ${isCurrent(item.href) ? 'bg-white/10 text-white' : 'text-white/80'}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
