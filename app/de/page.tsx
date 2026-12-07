import type { Metadata } from 'next'
import KonfeksLanding from '@/components/KonfeksLanding'
import { localizedAlternates } from '@/lib/site-locales'

export const metadata: Metadata = {
  title: 'Bekleidungsproduktion und Sourcing in der Türkei | Konfeks',
  description: 'Bekleidungsproduktion für europäische Marken und Händler: Jersey, Sweatstoffe und leichte Webware in der Türkei sowie Baumwollprogramme in Usbekistan.',
  alternates: localizedAlternates('de'),
}

export default function Page() {
  return <KonfeksLanding initialLang="de" />
}
