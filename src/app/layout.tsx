import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Meridian Customer Portal',
  description: 'Self-service portal for Meridian Industries customers.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-meridian-mist text-meridian-ink antialiased">
        {children}
      </body>
    </html>
  );
}
