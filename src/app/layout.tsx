import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { DbProvider } from '../context/DbContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'OrbitOps AI | Intelligent Scheduling & Workforce Optimization',
  description:
    'Automate appointment booking, resource allocation, and workforce scheduling using advanced NVIDIA NIM AI engines. Optimize utilization, forecast demand, and eliminate no-shows.',
  keywords: [
    'AI Scheduling',
    'Workforce Optimization',
    'NVIDIA NIM',
    'Next.js 15',
    'Resource Allocation',
    'No-Show Prediction',
    'Booking Platform'
  ],
  authors: [{ name: 'OrbitOps AI Team' }],
  robots: 'index, follow',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" style={{ colorScheme: 'dark' }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased bg-[#030014] text-gray-100 transition-colors duration-300`}
      >
        <DbProvider>{children}</DbProvider>
      </body>
    </html>
  );
}
