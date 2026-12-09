import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tofik Abdulkerim — Software Engineer',
  description:
    'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
  openGraph: {
    title: 'Tofik Abdulkerim — Software Engineer',
    description:
      'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tofik Abdulkerim — Software Engineer',
    description:
      'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-accent-cyan-bright selection:text-on-accent-cyan-bright min-h-screen"
      >
        <div
          className="fixed inset-0 pointer-events-none bg-grid-fade z-0"
          aria-hidden="true"
        />
        {children}
      </body>
    </html>
  );
}
