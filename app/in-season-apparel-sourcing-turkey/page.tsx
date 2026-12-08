import type { Metadata } from 'next'
import Link from 'next/link'

const url = 'https://www.konfeks.net/in-season-apparel-sourcing-turkey'
const title = 'In-Season Apparel Sourcing in Turkey | Konfeks NEXT'
const description = 'Close a collection gap with Konfeks NEXT. Stock-backed fabric sourcing in Türkiye for UK and EU buying teams, with a defined route from brief to delivery.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Konfeks Tekstil' },
}

const steps = [
  {
    title: 'Find it.',
    text: 'Send us the missing style, reference garment or tech pack, your target cost, quantities by colour and required delivery date. We check which fabrics are available now and whether the delivery window is realistic.',
  },
  {
    title: 'Adapt it.',
    text: 'We share the closest options with verified quantities, price and stock validity. We can work from your measurements, match the fit of a reference, or start from an existing Konfeks fit. You approve the fabric and fit before we go further.',
  },
  {
    title: 'Deliver it.',
    text: 'We agree the sampling and production calendar before you commit, then coordinate production, quality checks, packing and shipment through one Istanbul point of contact.',
  },
]

const questions = [
  {
    title: 'What products are a good fit?',
    text: 'Jersey tops and dresses, fleece and sweats, and selected light woven styles are good starting points. The best candidates are styles that can use an available fabric and a workable fit without a long development cycle.',
  },
  {
    title: 'What MOQ and lead time should we plan for?',
    text: 'As a starting point, typical Türkiye programmes are around 500–700 pieces per style and 6–8 weeks in bulk. Those figures are indicative, not a promise. For in-season briefs, we confirm the actual minimums by style and colour, available fabric, production capacity and the dispatch date before you commit.',
  },
  {
    title: 'What if we need a different production setup?',
    text: <>Türkiye is our first choice for fast in-season orders. If your brief calls for a different fabric, order size or production setup, we can look at other facilities in our production network. For example, we can discuss <Link href="/apparel-sourcing-turkey-uzbekistan" className="underline underline-offset-4">larger cotton jersey runs in Uzbekistan</Link>.</>,
  },
]

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': url + '#service',
  name: 'Konfeks NEXT',
  serviceType: 'In-season apparel sourcing',
  url, description,
  provider: { '@id': 'https://www.konfeks.net/#org' },
}

const inquiry = 'mailto:info@konfeks.net?subject=' + encodeURIComponent('Konfeks NEXT | In-season sourcing brief') + '&body=' + encodeURIComponent('Hi Konfeks NEXT,\n\nStyle or product category:\nFabric or reference:\nQuantity by colour:\nTarget cost:\nRequired delivery date and destination:\n\nI will attach any relevant references or tech packs.\n')

export default function InSeasonApparelSourcing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link href="/" className="font-semibold tracking-tight">Konfeks Tekstil</Link>
          <a href={inquiry} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Send a brief</a>
        </div>
      </header>
      <main>
        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-300">Konfeks NEXT · For UK &amp; EU buying teams</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">In-season apparel sourcing in Turkey</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">A style is selling faster than planned, or there’s a gap in the range your next collection won’t fill in time. Konfeks NEXT helps your buying and sourcing teams turn that brief into a stock-backed production plan.</p>
            <a href={inquiry} className="mt-8 inline-flex rounded-full bg-emerald-300 px-5 py-3 font-semibold text-slate-900 hover:bg-emerald-200">Send us your brief</a>
          </div>
        </section>
        <section aria-labelledby="how" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="how" className="text-3xl font-bold tracking-tight">Find it. Adapt it. Deliver it.</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span aria-hidden="true" className="text-sm font-semibold text-emerald-800">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-700">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="example" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <h2 id="example" className="text-2xl font-bold">Example brief: a jersey dress missing from the range</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">You have the fit reference and a firm delivery window. We check stocked jersey for the right weight, drape and colour, verify there are enough metres for your run and work back from the delivery date. If an option won’t meet the brief, we say so before sampling.</p>
          </div>
        </section>
        <section aria-labelledby="buyer-questions" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="buyer-questions" className="text-3xl font-bold tracking-tight">What buyers ask</h2>
          <dl className="mt-6 max-w-3xl divide-y divide-slate-200">
            {questions.map((q) => (
              <div key={q.title} className="py-4">
                <dt className="font-semibold">{q.title}</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{q.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-6 text-sm text-slate-700 sm:px-8">
          <a href={inquiry} className="underline underline-offset-4">Discuss production in Türkiye or elsewhere in our network</a>
          <Link href="/#capabilities" className="underline underline-offset-4">Konfeks manufacturing capabilities</Link>
          <a href="mailto:info@konfeks.net" className="underline underline-offset-4">info@konfeks.net</a>
        </div>
      </footer>
    </div>
  )
}
