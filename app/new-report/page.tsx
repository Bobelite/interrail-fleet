import { PageShell } from '@/components/PageShell';
import { demoVehicles } from '@/lib/mock-data';

export default function NewReportPage() {
  return (
    <PageShell subtitle="Employees can submit service, repair, or note reports from their phone">
      <div className="card">
        <div className="stack">
          <div>
            <h1 className="title">New Report</h1>
            <p className="text-muted">Mileage and hours are optional. Photos are optional too.</p>
          </div>
          <div className="field">
            <label className="label">Vehicle</label>
            <select className="select" defaultValue={demoVehicles[0].id}>
              {demoVehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.equipment_name} • Unit {vehicle.unit_number}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="label">Report Type</label>
            <select className="select" defaultValue="Repair">
              <option>Service</option>
              <option>Repair</option>
              <option>Note</option>
            </select>
          </div>
          <div className="field">
            <label className="label">Title</label>
            <input className="input" placeholder="Short description" defaultValue="Hydraulic leak on left rear" />
          </div>
          <div className="field">
            <label className="label">Description</label>
            <textarea className="textarea" defaultValue="Leak under rear axle after running for 20 minutes." />
          </div>
          <div className="grid-2">
            <div className="field">
              <label className="label">Mileage (optional)</label>
              <input className="input" placeholder="82450" />
            </div>
            <div className="field">
              <label className="label">Hours (optional)</label>
              <input className="input" placeholder="" />
            </div>
          </div>
          <div className="field">
            <label className="label">Photo (optional)</label>
            <input className="input" type="file" />
          </div>
          <button className="button">Submit Report</button>
        </div>
      </div>
    </PageShell>
  );
}
