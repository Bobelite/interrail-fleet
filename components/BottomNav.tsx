'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/', label: 'Home' },
  { href: '/vehicles', label: 'Vehicles' },
  { href: '/new-report', label: 'New' },
  { href: '/reports', label: 'Reports' }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={pathname === item.href ? 'bottom-nav-link active' : 'bottom-nav-link'}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
