export const BASE_URL = 'https://www.konfeks.net'
export const localePaths = { en: '/', es: '/es', de: '/de' } as const
export type SiteLang = keyof typeof localePaths

export const localizedUrls = {
  en: BASE_URL + localePaths.en,
  es: BASE_URL + localePaths.es,
  de: BASE_URL + localePaths.de,
  'x-default': BASE_URL + localePaths.en,
}

export function localizedAlternates(lang: SiteLang) {
  return { canonical: localizedUrls[lang], languages: localizedUrls }
}
