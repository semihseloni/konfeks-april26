import type { MetadataRoute } from 'next'
import { BASE_URL, localizedUrls } from '@/lib/site-locales'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...(['en', 'es', 'de'] as const).map((lang) => ({
      url: localizedUrls[lang],
      alternates: { languages: localizedUrls },
    })),
    { url: BASE_URL + '/kvkk', lastModified: new Date('2026-10-18') },
    { url: BASE_URL + '/in-season-apparel-sourcing-turkey' },
    { url: BASE_URL + '/apparel-sourcing-turkey-uzbekistan' },
    { url: BASE_URL + '/semih-seloni' },
    { url: BASE_URL + '/semih-seloni/tr' },
  ]
}
