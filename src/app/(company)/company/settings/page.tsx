import {
  Panel,
  SimulationBadge,
  StatusBadge,
} from '@/components/company/ConsoleUi';
export const metadata = { title: 'Settings' };
const integrations = ['OpenAI', 'Codex', 'GitHub', 'Supabase', 'Database'];
export default function SettingsPage() {
  return (
    <>
      <header className="company-header">
        <div>
          <p className="eyebrow">Prototype configuration</p>
          <h1>Settings</h1>
          <p>
            Read-only connection status. No secrets, credentials, or
            configuration are stored here.
          </p>
        </div>
        <SimulationBadge />
      </header>
      <Panel title="Integration status" eyebrow="Stage B deferred">
        <div className="list">
          {integrations.map((name) => (
            <div className="list-row" key={name}>
              <div>
                <strong>{name}</strong>
                <p>Not configured for the Stage A prototype.</p>
              </div>
              <StatusBadge status="disconnected" />
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Security notice" eyebrow="Important">
        <p className="notice">
          This local prototype is not authenticated and must not be deployed
          publicly. Owner-only server authorization belongs to Stage B and is
          not implemented.
        </p>
      </Panel>
    </>
  );
}
