import { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { Logo } from './Logo';

export function PageShell({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <Logo />
          <p className="subtitle">{subtitle ?? 'Simple mobile fleet reporting'}</p>
        </div>
      </header>
      <main className="page-content">{children}</main>
      <BottomNav />
    </div>
  );
}
