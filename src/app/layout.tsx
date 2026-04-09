import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Total Lawn Care | Walker, LA',
  description: 'Premium lawn care and landscaping for Walker, LA with fast quotes, service clarity, and modern local-business design.',
  keywords: 'lawn care, landscaping, Walker Louisiana, mowing, maintenance, landscape design, holiday lighting',
  openGraph: {
    title: 'Total Lawn Care | Walker, LA',
    description: 'Premium lawn care and landscaping for Walker, LA.',
    type: 'website',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
