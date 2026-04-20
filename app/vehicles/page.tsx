import { PageShell } from '@/components/PageShell';
import { demoVehicles, demoReports } from '@/lib/mock-data';

export default function VehiclesPage() {
  return (
    <PageShell subtitle="Vehicle list, current readings, and next oil change">
      <div className="stack">
        {demoVehicles.map((vehicle) => {
          const openCount = demoReports.filter((report) => report.vehicle_id === vehicle.id && report.status !== 'Closed').length;
          return (
            <div key={vehicle.id} className="vehicle-card">
              <div className="row">
                <div>
                  <h2 style={{ margin: 0 }}>{vehicle.equipment_name}</h2>
                  <p className="text-muted">Unit {vehicle.unit_number}</p>
                </div>
                <span className={openCount > 0 ? 'badge open' : 'badge closed'}>{openCount} open</span>
              </div>
              <div className="mini-grid" style={{ marginTop: 12 }}>
                <div className="mini-card">
                  <div className="kicker">Current Mileage</div>
                  <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800 }}>{vehicle.current_mileage ?? '—'}</div>
                </div>
                <div className="mini-card">
                  <div className="kicker">Current Hours</div>
                  <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800 }}>{vehicle.current_hours ?? '—'}</div>
                </div>
                <div className="mini-card" style={{ gridColumn: '1 / -1' }}>
                  <div className="kicker">Next Oil Change</div>
                  <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800 }}>{vehicle.next_oil_change ?? '—'}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
