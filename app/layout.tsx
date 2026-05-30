import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['500', '600', '700', '800']
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://blinksites.vercel.app';
const TITLE = 'BlinkSites — World-class websites for local businesses & MSMEs';
const DESCRIPTION =
  'We build lightning-fast, premium websites for local businesses and MSMEs that turn casual visitors into paying customers.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'BlinkSites',
  keywords: [
    'website design',
    'local business website',
    'MSME website',
    'web design agency',
    'landing page design',
    'local SEO'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'BlinkSites',
    title: TITLE,
    description: DESCRIPTION
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION
  },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased bg-bg-base text-text-primary">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
