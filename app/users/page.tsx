import { PageShell } from '@/components/PageShell';
import { demoProfile } from '@/lib/mock-data';

const demoUsers = [
  { name: 'Admin', role: 'Admin' },
  { name: 'Mike', role: 'Mechanic' },
  { name: 'Evan', role: 'Employee' }
];

export default function UsersPage() {
  return (
    <PageShell subtitle="Add managers, mechanics, and employees later without changing the rest of the app">
      <div className="stack">
        <div className="card">
          <h1 className="title">Users</h1>
          <p className="text-muted">Current demo account: {demoProfile.full_name}</p>
          <div className="stack" style={{ marginTop: 14 }}>
            {demoUsers.map((user) => (
              <div key={user.name} className="report-card">
                <div className="row">
                  <div>
                    <h2 style={{ margin: 0 }}>{user.name}</h2>
                    <p className="text-muted">{user.role}</p>
                  </div>
                  <button className="button secondary" style={{ width: 'auto' }}>Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Add User</h2>
          <div className="stack">
            <div className="field">
              <label className="label">Name</label>
              <input className="input" placeholder="Employee name" />
            </div>
            <div className="field">
              <label className="label">Role</label>
              <select className="select" defaultValue="Employee">
                <option>Employee</option>
                <option>Mechanic</option>
                <option>Admin</option>
              </select>
            </div>
            <button className="button">Add User</button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
