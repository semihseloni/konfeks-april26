const BASE = 'https://www.konfeks.net'
const ID = BASE + '/semih-seloni/#semih'

type Lang = 'en' | 'tr'

const copy = {
  en: {
    path: '/semih-seloni/',
    alt: { label: 'Türkçe', href: '/semih-seloni/tr/', lang: 'tr' },
    desc: 'Semih Seloni is an Istanbul-based founder and consultant. He owns Konfeks, an apparel manufacturer and exporter with about 27 years of history, and builds clothing brands including MSSNG Pieces and Cherry Pick.',
    eyebrow: 'Istanbul',
    lead: 'Operator and brand builder. I run an apparel manufacturing and export business across four sourcing origins, and I build clothing brands, for others and for myself.',
    aboutH: 'About',
    about: [
      'I started on the production side of fashion and have stayed close to it. Today I own Konfeks, an Istanbul apparel manufacturer and exporter with about 27 years of history, and I run it hands-on: private label knitwear, woven garments, sportswear and activewear for brands and retailers.',
      'My view is that most sourcing problems are origin and structure problems, not price problems. A style that fails at one minimum order quantity works at another, and the right country changes with volume, fabric and lead time. So I put every origin on the table (Türkiye, Uzbekistan, China, Bangladesh) and let the brief decide, backed by audited partner factories (SEDEX or amfori BSCI, OEKO-TEX).',
      'I also build brands. MSSNG Pieces, my own label, is a working proof of the idea that detail and restraint beat loud logos. What I learn there goes straight back into how I help other founders and creators launch.',
    ],
    doH: 'What I do',
    does: [
      { t: 'Manufacturing and sourcing', d: 'Private label production and in-season sourcing from brief to delivery, with one accountable point of contact in Istanbul and the freedom to move a programme between origins as economics change.' },
      { t: 'Brand building', d: 'I build clothing brands for anyone serious about launching one, and for my own account. Concept, collection structure, samples, production and shipping, with realistic minimums and unit economics set before a single piece is cut.' },
      { t: 'Consulting', d: 'Sourcing strategy, origin and supplier selection, factory compliance, and go-to-market for new apparel brands. Practical advice from someone who carries the production risk himself.' },
    ],
    workH: 'Ventures',
    cards: [
      { n: 'Konfeks', k: 'Apparel manufacturing and export', d: 'Private label knitwear, woven garments, sportswear and activewear, with sourcing in Türkiye, Uzbekistan, China and Bangladesh. About 27 years of history.', u: 'https://www.konfeks.net/', t: 'konfeks.net' },
      { n: 'MSSNG Pieces', k: 'Clothing brand', d: 'Clothes + Culture. A premium label with a contrast-stitch signature on every piece, made in small series.', u: 'https://mssng-pieces.com/', t: 'mssng-pieces.com' },
      { n: 'Cherry Pick', k: 'Creator brand agency', d: 'With my co-founder Ariel Cozocaru, we help influencers and creators launch clothing brands under their own name: design, production and shipping handled for them.', u: 'https://cherrypickagency.com/', t: 'cherrypickagency.com' },
    ],
    moreH: 'Elsewhere',
    contactH: 'Contact',
    contact: 'For production, brand building, consulting or partnerships, contact me at',
  },
  tr: {
    path: '/semih-seloni/tr/',
    alt: { label: 'English', href: '/semih-seloni/', lang: 'en' },
    desc: "Semih Seloni, İstanbul merkezli girişimci. Yaklaşık 27 yıllık geçmişi olan hazır giyim üreticisi ve ihracatçısı Konfeks'in sahibi ve MSSNG Pieces giyim markasının kurucusu.",
    eyebrow: 'İstanbul',
    lead: 'Operatör ve marka kurucusu. Dört tedarik ülkesinde hazır giyim üretimi ve ihracatı yönetiyor, başkaları için ve kendim için giyim markaları kuruyorum.',
    aboutH: 'Hakkında',
    about: [
      "Moda sektörüne üretim tarafından girdim ve ondan hiç uzaklaşmadım. Bugün yaklaşık 27 yıllık geçmişi olan İstanbul merkezli hazır giyim üreticisi ve ihracatçısı Konfeks'in sahibiyim ve işin başındayım: markalar ve perakendeciler için özel etiketli triko, dokuma, spor ve aktif giyim.",
      "Bana göre tedarik sorunlarının çoğu fiyat değil, ülke ve yapı sorunudur. Bir modelin tutmadığı minimum adette başka bir adette tutar; doğru ülke hacme, kumaşa ve termine göre değişir. Bu yüzden tüm seçenekleri (Türkiye, Özbekistan, Çin, Bangladeş) masaya koyuyor, kararı brief'e bırakıyorum. Arkada denetimli ortak fabrikalar var (SEDEX veya amfori BSCI, OEKO-TEX).",
      "Aynı zamanda marka kuruyorum. Kendi markam MSSNG Pieces, detay ve sadeliğin gürültülü logolardan daha güçlü olduğu fikrinin canlı kanıtı. Orada öğrendiklerim, diğer kurucu ve içerik üreticilerinin lansmanına nasıl yardım ettiğime doğrudan yansıyor.",
    ],
    doH: 'Ne yapıyorum',
    does: [
      { t: 'Üretim ve tedarik', d: "Brief'ten teslimata özel etiketli üretim ve sezon içi tedarik; İstanbul'da tek sorumlu muhatap ve ekonomi değiştikçe programı ülkeler arasında taşıyabilme esnekliği." },
      { t: 'Marka kurma', d: 'Ciddi biçimde marka kurmak isteyen herkes için ve kendi hesabıma giyim markaları kuruyorum. Konsept, koleksiyon yapısı, numune, üretim ve sevkiyat; tek parça kesilmeden önce gerçekçi minimumlar ve birim ekonomisi netleşir.' },
      { t: 'Danışmanlık', d: 'Tedarik stratejisi, ülke ve tedarikçi seçimi, fabrika uyumluluğu ve yeni giyim markaları için pazara çıkış. Üretim riskini bizzat taşıyan birinden pratik tavsiye.' },
    ],
    workH: 'Girişimler',
    cards: [
      { n: 'Konfeks', k: 'Hazır giyim üretimi ve ihracat', d: "Triko, dokuma, spor ve aktif giyimde özel etiketli üretim; Türkiye, Özbekistan, Çin ve Bangladeş'te tedarik. Yaklaşık 27 yıllık geçmiş.", u: 'https://www.konfeks.net/', t: 'konfeks.net' },
      { n: 'MSSNG Pieces', k: 'Giyim markası', d: 'Clothes + Culture. Her parçada kontrast karyoka dikiş imzası olan, küçük seriler halinde üretilen premium bir marka.', u: 'https://mssng-pieces.com/', t: 'mssng-pieces.com' },
      { n: 'Cherry Pick', k: 'Yaratıcı markası ajansı', d: 'Ortağım Ariel Cozocaru ile influencer ve içerik üreticilerinin kendi adlarıyla giyim markası kurmasına yardım ediyoruz: tasarım, üretim ve sevkiyat bizde.', u: 'https://cherrypickagency.com/', t: 'cherrypickagency.com' },
    ],
    moreH: 'Diğer',
    contactH: 'İletişim',
    contact: 'Üretim, marka kurma, danışmanlık veya ortaklık için bana ulaşın:',
  },
} as const

export const semihMeta = (lang: Lang) => {
  const c = copy[lang]
  const title = lang === 'en'
    ? 'Semih Seloni — Founder of Konfeks and MSSNG Pieces | Istanbul'
    : 'Semih Seloni — Konfeks ve MSSNG Pieces kurucusu | İstanbul'
  const url = BASE + c.path
  return {
    title,
    description: c.desc,
    alternates: {
      canonical: url,
      languages: { en: BASE + '/semih-seloni/', tr: BASE + '/semih-seloni/tr/', 'x-default': BASE + '/semih-seloni/' },
    },
    openGraph: { title, description: c.desc, url, type: 'profile' as const, siteName: 'Konfeks Tekstil' },
  }
}

const css = `
.sp{--ink:#16140f;--mut:#6b665c;--bg:#f6f3ec;--line:#ddd7c8;--acc:#1f3a2e;font:18px/1.65 Georgia,'Times New Roman',serif;color:var(--ink);background:var(--bg);min-height:100vh}
.sp *{box-sizing:border-box}.sp p,.sp h1,.sp h2,.sp h3{margin:0}
.sp .wrap{max-width:860px;margin:0 auto;padding:0 28px}
.sp header{padding:28px 0;display:flex;justify-content:space-between;font:14px system-ui,sans-serif;letter-spacing:.04em}
.sp a{color:var(--acc)}.sp header a{color:var(--mut);text-decoration:none}
.sp .hero{padding:72px 0 56px;border-bottom:1px solid var(--line);display:grid;grid-template-columns:1fr 280px;gap:48px;align-items:center}
.sp .portrait{width:100%;height:auto;border-radius:4px;display:block}
@media(max-width:760px){.sp .hero{grid-template-columns:1fr;padding-top:40px}.sp .portrait{max-width:260px;order:-1}}
.sp .eye{font:13px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.sp h1{font-size:clamp(44px,8vw,84px);line-height:1.02;font-weight:400;margin:14px 0 22px;letter-spacing:-.02em}
.sp .lead{font-size:clamp(20px,2.6vw,26px);max-width:620px;color:#2d2a22}
.sp section{padding:48px 0;border-bottom:1px solid var(--line)}
.sp h2{font:600 13px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mut);margin-bottom:22px}
.sp p+p{margin-top:16px}
.sp .does{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:32px}
.sp .does h3{font-size:22px;font-weight:400;margin-bottom:8px}.sp .does p{font-size:16px;color:#2d2a22}
.sp .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}
@media(max-width:680px){.sp .cards{grid-template-columns:1fr}}
.sp .card{background:#fff;border:1px solid var(--line);padding:28px;border-radius:4px}
.sp .card h3{font-size:28px;font-weight:400}
.sp .card .k{font:13px system-ui,sans-serif;color:var(--mut);margin:4px 0 14px}
.sp .card p{font-size:16px}.sp .card a{display:inline-block;margin-top:14px;font:15px system-ui,sans-serif}
.sp footer{padding:36px 0 56px;font:14px system-ui,sans-serif;color:var(--mut)}
`

export default function SemihPage({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': ID,
    name: 'Semih Seloni',
    url: BASE + '/semih-seloni/',
    description: c.desc,
    jobTitle: 'Founder and owner',
    email: 'semih@konfeks.net',
    homeLocation: { '@type': 'Place', name: 'Istanbul, Türkiye' },
    worksFor: { '@id': BASE + '/#org' },
    owns: { '@id': 'https://mssng-pieces.com/#org' },
    image: BASE + '/images/semih-seloni.webp',
    knowsAbout: ['Apparel manufacturing', 'Knitwear', 'Sportswear', 'Activewear', 'Private label clothing', 'Garment sourcing'],
    sameAs: ['https://www.linkedin.com/in/semih-seloni-65225433'],
  }
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: BASE + c.path,
    inLanguage: lang,
    mainEntity: { '@id': ID },
  }
  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <div className="wrap">
        <header>
          <span>SEMIH SELONI</span>
          <a href={c.alt.href} hrefLang={c.alt.lang}>{c.alt.label}</a>
        </header>
        <div className="hero">
          <div>
            <div className="eye">{c.eyebrow}</div>
            <h1>Semih Seloni</h1>
            <p className="lead">{c.lead}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="portrait" src="/images/semih-seloni.webp" width={720} height={960} alt="Portrait of Semih Seloni" />
        </div>
        <section>
          <h2>{c.aboutH}</h2>
          {c.about.map((p) => <p key={p}>{p}</p>)}
        </section>
        <section>
          <h2>{c.doH}</h2>
          <div className="does">
            {c.does.map((x) => (
              <div key={x.t}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>{c.workH}</h2>
          <div className="cards">
            {c.cards.map((x) => (
              <div className="card" key={x.n}>
                <h3>{x.n}</h3>
                <div className="k">{x.k}</div>
                <p>{x.d}</p>
                <a href={x.u} rel="me">{x.t} →</a>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>{c.moreH}</h2>
          <p><a href="https://www.linkedin.com/in/semih-seloni-65225433" rel="me noopener" target="_blank">LinkedIn</a></p>
        </section>
        <section style={{ border: 0 }}>
          <h2>{c.contactH}</h2>
          <p>{c.contact} <a href="mailto:semih@konfeks.net">semih@konfeks.net</a></p>
        </section>
        <footer>© 2026 Semih Seloni</footer>
      </div>
    </div>
  )
}
