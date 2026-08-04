import { ChangeCards } from '@/components/company/ChangeReviewCentre';
import { SimulationBadge } from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'View Changes' };
export default function ChangesPage() {
  const changes = companyRepository.getLatestChanges(3);
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Review centre</p>
          <h1>Latest changes</h1>
          <p>
            Review the three most recent simulated website updates. Every
            decision resets on refresh.
          </p>
        </div>
        <SimulationBadge />
      </header>
      <ChangeCards changes={changes} />
    </>
  );
}
