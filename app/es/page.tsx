import type { Metadata } from 'next'
import KonfeksLanding from '@/components/KonfeksLanding'
import { localizedAlternates } from '@/lib/site-locales'

export const metadata: Metadata = {
  title: 'Fabricación textil y sourcing en Turquía | Konfeks',
  description: 'Producción de prendas para marcas y minoristas europeos: punto jersey, felpa y tejidos ligeros en Turquía y programas de algodón en Uzbekistán.',
  alternates: localizedAlternates('es'),
}

export default function Page() {
  return <KonfeksLanding initialLang="es" />
}
