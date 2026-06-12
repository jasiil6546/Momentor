import '../index.css';
import { Figtree, Inter } from 'next/font/google';

// Load fonts via next/font — no external CDN calls, zero layout shift
const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-figtree',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: {
    default: "Momentor - India's First Journalism Driven Career Truth Platform",
    template: '%s | Momentor',
  },
  description:
    "Momentor is India's first dedicated education journalism platform, dismantling the hype and exposing the realities of global careers through research and investigation.",
  keywords: [
    'Career Journalism',
    'Education Truth',
    'Global Careers',
    'Student Mentorship',
    'Career Investigation',
    'Kerala Education',
  ],
  authors: [{ name: 'Momentor Editorial Team' }],
  openGraph: {
    title: 'Momentor - Dismantling Career Hype',
    description:
      "India's first journalism-driven career truth platform. We expose the reality of global job markets.",
    url: 'https://momentor.in',
    siteName: 'Momentor',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: "Momentor - India's First Career Journalism Platform",
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Momentor - Dismantling Career Hype',
    description:
      "India's first journalism-driven career truth platform. We expose the reality of global job markets.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import SmoothScroll from '../components/SmoothScroll';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${inter.variable}`}
    >
      <body className="antialiased bg-dark-bg text-white font-figtree flex flex-col min-h-screen">
        <SmoothScroll>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
