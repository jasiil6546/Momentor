import '../index.css';

export const metadata = {
  title: {
    default: 'Momentor - India’s First Journalism Driven Career Truth Platform',
    template: '%s | Momentor'
  },
  description: 'Momentor is India’s first dedicated education journalism platform, dismantling the hype and exposing the realities of global careers through research and investigation.',
  keywords: ['Career Journalism', 'Education Truth', 'Global Careers', 'Student Mentorship', 'Career Investigation', 'Kerala Education'],
  authors: [{ name: 'Momentor Editorial Team' }],
  openGraph: {
    title: 'Momentor - Dismantling Career Hype',
    description: 'India’s first journalism-driven career truth platform. We expose the reality of global job markets.',
    url: 'https://momentor.in',
    siteName: 'Momentor',
    images: [
      {
        url: '/og-image.jpg', // Placeholder for actual OG image
        width: 1200,
        height: 630,
        alt: 'Momentor - India’s First Career Journalism Platform',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Momentor - Dismantling Career Hype',
    description: 'India’s first journalism-driven career truth platform. We expose the reality of global job markets.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import SmoothScroll from '../components/SmoothScroll';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,300..900;1,300..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
