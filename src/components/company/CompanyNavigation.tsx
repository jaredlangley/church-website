'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [
  ['/company', 'Command centre'],
  ['/company/tasks', 'Tasks'],
  ['/company/changes', 'View Changes'],
  ['/company/employees', 'Employees'],
  ['/company/approvals', 'Approvals'],
  ['/company/activity', 'Activity'],
  ['/company/memory', 'Memory'],
  ['/company/settings', 'Settings'],
] as const;
export function CompanyNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Company console">
      <p className="nav-label">Operations</p>
      {links.map(([href, label]) => {
        const active =
          href === '/company' ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={active ? 'active' : ''}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
