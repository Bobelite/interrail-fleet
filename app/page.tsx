import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { demoReports } from '@/lib/mock-data';

export default function HomePage() {
  const openCount = demoReports.filter((item) => item.status === 'Open').length;
  const progressCount = demoReports.filter((item) => item.status === 'In Progress').length;
  const closedCount = demoReports.filter((item) => item.status === 'Closed').length;

  return (
    <PageShell>
      <div className="stack">
        <div className="grid-2">
          <div className="stat-card">
            <div className="kicker">Open Reports</div>
            <div className="big-value">{openCount}</div>
          </div>
          <div className="stat-card">
            <div className="kicker">In Progress</div>
            <div className="big-value">{progressCount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="kicker">Recently Closed</div>
          <div className="big-value">{closedCount}</div>
          <p className="small">Closed reports stay visible for 30 days, then move to the monthly archive for admins and mechanics.</p>
        </div>

        <Link href="/new-report" className="tile primary">
          <h2 style={{ margin: 0 }}>New Report</h2>
          <p className="text-muted" style={{ color: '#dbeafe' }}>Service, repair, or note</p>
        </Link>

        <Link href="/vehicles" className="tile">
          <h2 style={{ margin: 0 }}>Vehicles</h2>
          <p className="text-muted">See current mileage, current hours, and next oil change.</p>
        </Link>

        <Link href="/reports" className="tile">
          <h2 style={{ margin: 0 }}>Live Queue</h2>
          <p className="text-muted">Everyone sees open and in-progress work. Admins and mechanics also see recent closures and archive records.</p>
        </Link>
      </div>
    </PageShell>
  );
}
