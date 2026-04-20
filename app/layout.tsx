import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Interrail Fleet',
  description: 'Mobile fleet reporting for Interrail.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
