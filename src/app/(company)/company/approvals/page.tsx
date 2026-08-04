import { ApprovalControls } from '@/components/company/ApprovalControls';
import {
  Panel,
  SimulationBadge,
  StatusBadge,
} from '@/components/company/ConsoleUi';
import { companyRepository } from '@/modules/company';
export const metadata = { title: 'Approvals' };
export default function ApprovalsPage() {
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Owner decision gates</p>
          <h1>Approval queue</h1>
          <p>
            Controls demonstrate workflow only. Decisions are not persisted or
            transmitted.
          </p>
        </div>
        <SimulationBadge />
      </header>
      {companyRepository.getApprovals().map((a) => (
        <Panel key={a.id} title={a.title} eyebrow={a.gate.replaceAll('_', ' ')}>
          <StatusBadge status={a.status} />
          <p>{a.impact}</p>
          <p className="notice">
            Requested by {a.requestedBy} at{' '}
            {new Date(a.requestedAt).toLocaleString('en-ZA')}
          </p>
          <ApprovalControls />
        </Panel>
      ))}
    </>
  );
}
