import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://church.example'),
  title: {
    default: 'Ecclesia Kingdom Community',
    template: '%s | Ecclesia Kingdom Community',
  },
  description: 'Prepared for Eternity — on Earth as it is in Heaven.',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1597A8',
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}
