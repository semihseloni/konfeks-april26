import type { Metadata } from 'next'
import KonfeksLanding from '@/components/KonfeksLanding'
import { localizedAlternates } from '@/lib/site-locales'

export const metadata: Metadata = {
  title: 'Private Label Apparel Sourcing & Manufacturing in Turkey | Konfeks',
  description: 'Istanbul-based apparel sourcing for UK and EU brands. Jersey, fleece and light wovens in Türkiye, cotton programmes in Uzbekistan and polyester activewear in China.',
  alternates: localizedAlternates('en'),
}

export default function Page() {
  return <KonfeksLanding initialLang="en" />
}
