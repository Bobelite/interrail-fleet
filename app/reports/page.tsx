import { PageShell } from '@/components/PageShell';
import { demoReports, demoVehicles } from '@/lib/mock-data';

const vehicleById = Object.fromEntries(demoVehicles.map((vehicle) => [vehicle.id, vehicle]));

export default function ReportsPage() {
  return (
    <PageShell subtitle="Open and in-progress reports stay visible to everyone">
      <div className="stack">
        {demoReports.map((report) => {
          const vehicle = vehicleById[report.vehicle_id];
          const badgeClass = report.status === 'Closed' ? 'badge closed' : report.status === 'In Progress' ? 'badge progress' : 'badge open';
          return (
            <div key={report.id} className="report-card">
              <div className="row">
                <div>
                  <h2 style={{ margin: 0 }}>{report.title}</h2>
                  <p className="text-muted">{vehicle.equipment_name} • {report.type}</p>
                </div>
                <span className={badgeClass}>{report.status}</span>
              </div>
              <p className="text-muted" style={{ marginTop: 10 }}>{report.description}</p>
              <div className="mini-grid" style={{ marginTop: 12 }}>
                <div className="mini-card">
                  <div className="kicker">Submitted</div>
                  <div style={{ marginTop: 6, fontWeight: 800 }}>{report.submitted_at}</div>
                </div>
                <div className="mini-card">
                  <div className="kicker">Closed</div>
                  <div style={{ marginTop: 6, fontWeight: 800 }}>{report.closed_at ?? '—'}</div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Mechanic / Admin Close-Out</h2>
          <p className="text-muted">When a report is closed, vehicle mileage and hours update only if a new value is entered. Next oil change is entered manually here.</p>
          <div className="stack" style={{ marginTop: 14 }}>
            <div className="grid-2">
              <div className="field">
                <label className="label">Mileage at close</label>
                <input className="input" placeholder="82510" />
              </div>
              <div className="field">
                <label className="label">Hours at close</label>
                <input className="input" />
              </div>
            </div>
            <div className="field">
              <label className="label">Next oil change</label>
              <input className="input" placeholder="85000" />
            </div>
            <div className="field">
              <label className="label">Closing notes</label>
              <textarea className="textarea" defaultValue="Replaced hose and topped off fluid." />
            </div>
            <div className="button-row">
              <button className="button secondary">Mark In Progress</button>
              <button className="button">Close Report</button>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
