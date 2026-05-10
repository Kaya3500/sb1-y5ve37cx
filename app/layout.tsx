import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] });

export const metadata: Metadata = {
  title: 'OracleMarkets — Financial Prediction Terminal',
  description: 'Crowd-powered financial predictions, AI price targets, and live leaderboards.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className} style={{ background: '#0a0a0a', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  );
}
