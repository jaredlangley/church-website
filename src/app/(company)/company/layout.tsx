import type { Metadata } from 'next';
import Link from 'next/link';
import { CompanyNavigation } from '@/components/company/CompanyNavigation';
import { SimulationProvider } from '@/components/company/SimulationController';
import './company.css';
export const metadata: Metadata = {
  title: {
    default: 'Company Console Prototype',
    template: '%s | Company Console',
  },
  robots: { index: false, follow: false },
};
export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="company-root">
      <div className="prototype-banner">
        Prototype mode — all activity, employees, approvals, tests, costs and
        timelines shown here are simulated.
      </div>
      <div className="company-frame">
        <aside className="company-sidebar">
          <Link className="company-brand" href="/company">
            <span>Ecclesia digital</span>AI Company Console
          </Link>
          <CompanyNavigation />
        </aside>
        <main className="company-main">
          <SimulationProvider>{children}</SimulationProvider>
        </main>
      </div>
    </div>
  );
}
