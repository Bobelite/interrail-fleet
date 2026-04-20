import { PageShell } from '@/components/PageShell';

const archiveMonths = [
  { label: 'April 2026', count: 14 },
  { label: 'March 2026', count: 21 },
  { label: 'February 2026', count: 18 }
];

export default function ArchivePage() {
  return (
    <PageShell subtitle="Admins and mechanics see archived reports after 30 days">
      <div className="stack">
        {archiveMonths.map((month) => (
          <div key={month.label} className="card">
            <div className="row">
              <div>
                <h2 style={{ margin: 0 }}>{month.label}</h2>
                <p className="text-muted">{month.count} closed reports</p>
              </div>
              <button className="button secondary" style={{ width: 'auto' }}>Open Folder</button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
