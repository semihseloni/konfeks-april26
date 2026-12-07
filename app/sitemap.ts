import type { MetadataRoute } from 'next'

const BASE = 'https://www.konfeks.net'
const languages = {
  en: `${BASE}/`,
  es: `${BASE}/es`,
  de: `${BASE}/de`,
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-10-18')
  return [
    { url: `${BASE}/`, lastModified, alternates: { languages } },
    { url: `${BASE}/es`, lastModified, alternates: { languages } },
    { url: `${BASE}/de`, lastModified, alternates: { languages } },
    { url: `${BASE}/kvkk`, lastModified },
    { url: `${BASE}/in-season-apparel-sourcing-turkey` },
  ]
}
