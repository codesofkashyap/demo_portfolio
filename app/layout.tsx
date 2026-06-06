import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kashyap Patel | Software Engineer',
  description:
    'Software Engineer building AI-powered product experiences across LLMs, full-stack systems, backend infrastructure, and real-time UX.',
  openGraph: {
    title: 'Kashyap Patel | Software Engineer',
    description:
      'Software Engineer building AI-powered product experiences across LLMs, full-stack systems, backend infrastructure, and real-time UX.',
    type: 'website',
    url: 'https://kashyap-os.vercel.app',
    siteName: 'KashyapOS'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kashyap Patel | Software Engineer',
    description:
      'Software Engineer building AI-powered product experiences across LLMs, full-stack systems, backend infrastructure, and real-time UX.'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070b12'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
