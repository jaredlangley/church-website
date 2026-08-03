import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://church.example'),
  title: { default: 'Your Church Name', template: '%s | Your Church Name' },
  description:
    'A welcoming church community website. Approved church description coming soon.',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#173f3a',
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
