// app/layout.js — root layout: fonts, metadata, structured data.
import '@/app/globals.css'
import { DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { FAQS } from '@/lib/faqs'
import { SITE_URL, CONTACT, OFFERS } from '@/lib/content'

// One clean sans-serif for everything (headings and body).
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

const TITLE = 'Reach by Raff · Missed-call text-back and booking for local businesses'
const DESCRIPTION =
  'Stop losing the customers you already paid for. Websites, missed-call text-back, online booking and review requests for US local businesses: plumbers, HVAC, salons, clinics, movers and more. Live in 14 days or your setup fee back.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s · Reach by Raff' },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Reach by Raff',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Reach by Raff' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/og.png'] },
  icons: { icon: [{ url: '/favicon.png', type: 'image/png' }], shortcut: '/favicon.png', apple: '/favicon.png' },
  robots: { index: true, follow: true },
}

export const viewport = {
  themeColor: '#FAF6EE',
  colorScheme: 'light',
}

// Structured data. No street address on purpose: the business has no US office.
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: 'Reach by Raff',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    image: `${SITE_URL}/og.png`,
    description: DESCRIPTION,
    email: CONTACT.email,
    telephone: CONTACT.phoneTel,
    areaServed: { '@type': 'Country', name: 'United States' },
    founder: { '@type': 'Person', name: 'Raff' },
    sameAs: [CONTACT.instagram],
    makesOffer: OFFERS.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      description: o.promise,
    })),
    knowsAbout: ['Missed-call text-back', 'Online booking', 'Local SEO', 'Review requests', 'Local service businesses'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
]

// Adds .js-motion before first paint so animated elements start hidden
// (no flash). Skipped for reduced-motion users. If the motion script
// never loads, the class is removed after 2.5s so nothing stays hidden.
const motionFlag = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('js-motion')},2500)}}catch(e){}})();`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
