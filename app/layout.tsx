
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Konfeks Tekstil',
  description: 'Global textile manufacturing partner – Hubs in TR • UZ • CN.',
  alternates: {
    languages: {
      'en': 'https://www.konfeks.net/en',
      'es': 'https://www.konfeks.net/es',
      'de': 'https://www.konfeks.net/de',
      'x-default': 'https://www.konfeks.net/',
    }
  }
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.konfeks.net/#org',
      name: 'Konfeks Tekstil San. ve Tic. A.Ş.',
      alternateName: 'Konfeks Tekstil',
      url: 'https://www.konfeks.net/',
      description: 'Istanbul-based apparel manufacturer and exporter with hubs in Türkiye, Uzbekistan and China.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Atatürk Mah. Yunus Emre Cad. No: 9/4',
        addressLocality: 'Küçükçekmece',
        addressRegion: 'İstanbul',
        postalCode: '34307',
        addressCountry: 'TR',
      },
      brand: { '@id': 'https://mssng-pieces.com/#org' },
    },
    {
      '@type': 'Brand',
      '@id': 'https://mssng-pieces.com/#org',
      name: 'MSSNG Pieces',
      alternateName: ['MSSNG', 'Mssng Pieces'],
      url: 'https://mssng-pieces.com/',
      description: 'Premium unisex streetwear brand designed and made in Istanbul, Turkey, by Konfeks Tekstil.',
      sameAs: [
        'https://www.instagram.com/mssng.pieces/',
        'https://www.linkedin.com/company/145313252/',
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
