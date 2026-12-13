import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Source_Code_Pro } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  ),
  title: 'Tofik Abdulkerim — Software Engineer',
  description:
    'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
  openGraph: {
    title: 'Tofik Abdulkerim — Software Engineer',
    description:
      'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
    type: 'website',
    images: [
      {
        url: '/images/contact-orb.jpg',
        width: 1024,
        height: 1024,
        alt: 'Tofik Abdulkerim — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tofik Abdulkerim — Software Engineer',
    description:
      'Software engineer and competitive programmer crafting resilient full-stack systems, ML pipelines, and high-precision developer tools.',
    images: ['/images/contact-orb.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth dark ${plusJakarta.variable} ${sourceCodePro.variable}`}
    >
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
