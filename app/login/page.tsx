import { Logo } from '@/components/Logo';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="login-wrap">
      <div className="login-card">
        <div style={{ display: 'grid', justifyItems: 'center', gap: 18 }}>
          <Logo />
          <div style={{ textAlign: 'center' }}>
            <h1 className="title">Interrail Fleet</h1>
            <p className="text-muted">Hosted app starter. Replace demo login with Supabase auth before publishing.</p>
          </div>
        </div>
        <div className="stack" style={{ marginTop: 18 }}>
          <div className="field">
            <label className="label">Email</label>
            <input className="input" placeholder="admin@interrailfleet.com" />
          </div>
          <div className="field">
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <Link className="button" href="/">Open Preview Dashboard</Link>
          <div className="note-box">
            Recommended real setup: use email + password with Supabase Auth. Your display name can still be Admin.
          </div>
        </div>
      </div>
    </div>
  );
}
