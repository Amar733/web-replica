import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coronavirus Covid-19 Virus Data — Next.js Replica',
  description: 'Production-level Next.js data visualization dashboard replicating covid19virusdata.com with custom charts, dark mesh gradient, interactive toggles, and live API hooks.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#141418] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
