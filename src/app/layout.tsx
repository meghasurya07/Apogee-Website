import type { Metadata } from 'next';
import { COMPANY_NAME } from '@/constants';
import './globals.css';

export const metadata: Metadata = {
  title: COMPANY_NAME,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://db.onlinewebfonts.com/c/13ab13418f633c1b0516fed6e30bedbc?family=Suisse+Int%27l"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
