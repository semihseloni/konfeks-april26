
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
