import type { Metadata } from 'next'
import KonfeksLanding from '@/components/KonfeksLanding'

export const metadata: Metadata = {
  title: 'Private Label Apparel Sourcing & Manufacturing in Turkey | Konfeks',
  description: 'Istanbul-based apparel sourcing for UK and EU brands. Jersey, fleece and light wovens in Türkiye, cotton programmes in Uzbekistan and polyester activewear in China.',
  alternates: {
    canonical: 'https://www.konfeks.net/',
    languages: {
      en: 'https://www.konfeks.net/',
      es: 'https://www.konfeks.net/es',
      de: 'https://www.konfeks.net/de',
      'x-default': 'https://www.konfeks.net/',
    },
  },
}

export default function Page() {
  return <KonfeksLanding initialLang="en" />
}
