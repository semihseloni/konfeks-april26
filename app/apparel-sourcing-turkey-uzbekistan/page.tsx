import type { Metadata } from 'next'
import Link from 'next/link'

const path = '/apparel-sourcing-turkey-uzbekistan'
const url = 'https://www.konfeks.net' + path
const title = 'Apparel Sourcing in Turkey & Uzbekistan | Konfeks'
const description = 'A single Istanbul sourcing team for jersey, fleece and light wovens in Turkey and bulk cotton jersey in Uzbekistan. Compare production routes for UK and EU retailers.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Konfeks Tekstil' },
}

const routes = [
  {
    title: 'Türkiye: jersey, fleece and light wovens',
    intro: 'Start here for a deadline-led collection, a top-up order, or styles that need more sampling and fit work close to Europe.',
    categories: 'Jersey T-shirts and dresses, fleece hoodies and joggers, and selected light woven shirts and bottoms.',
    planning: 'A typical starting point is 500–700 pieces per style and 6–8 weeks for bulk production. We confirm the minimum by style and colour and agree when the production clock starts before you commit.',
  },
  {
    title: 'Uzbekistan: volume cotton jersey',
    intro: 'Consider this route when the order is a larger cotton programme and the delivery window can accommodate separate transit planning.',
    categories: 'Cotton jersey basics such as T-shirts and repeat styles, subject to fabric, finish and order size.',
    planning: 'We confirm minimums, fabric availability, the production calendar and transit separately. Bulk timing is quoted against the approved pre-production sample and does not include transit.',
  },
]

const brief = 'mailto:info@konfeks.net?subject=' + encodeURIComponent('Apparel sourcing brief | Turkey and Uzbekistan') + '&body=' + encodeURIComponent('Hi Konfeks,\n\nProduct and fabric:\nQuantities by style and colour:\nTarget cost:\nDelivery date and destination:\nTesting or audit requirements:\n\n')

export default function ApparelSourcingRoutes() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link href="/" className="font-semibold tracking-tight">Konfeks Tekstil</Link>
          <a href={brief} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Compare sourcing options</a>
        </div>
      </header>
      <main>
        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-300">Konfeks Tekstil · For UK &amp; EU retailers</p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">Apparel sourcing in Turkey and Uzbekistan</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">One Istanbul team to help you choose the production route. Türkiye for tighter deadlines, jersey and light wovens. Uzbekistan for larger cotton jersey programmes. We compare the options against your actual brief and delivery window.</p>
          </div>
        </section>
        <section aria-labelledby="routes" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="routes" className="text-3xl font-bold tracking-tight">Which route fits your order?</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {routes.map((route) => (
              <article key={route.title} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="text-xl font-semibold">{route.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-700">{route.intro}</p>
                <dl className="mt-5 space-y-4">
                  <div><dt className="font-semibold">Product examples</dt><dd className="mt-1 text-slate-700">{route.categories}</dd></div>
                  <div><dt className="font-semibold">Planning notes</dt><dd className="mt-1 text-slate-700">{route.planning}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <h2 className="text-2xl font-bold">What you get back with a quote</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">Share a tech pack or reference, fibre and weight requirements, your quantity by colour, target cost and when it needs to arrive. We separate sampling, bulk production and transit so you can compare dates. If your brief has a testing, traceability or factory-audit requirement, include it so we can confirm what applies to the proposed factory and fabric.</p>
            <a href={brief} className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700">Send a sourcing brief</a>
          </div>
        </section>
      </main>
      <footer className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-6 text-sm text-slate-700 sm:px-8">
          <Link href="/in-season-apparel-sourcing-turkey" className="underline underline-offset-4">Need to fill a gap this season? Explore Konfeks NEXT</Link>
          <Link href="/#capabilities" className="underline underline-offset-4">See manufacturing capabilities</Link>
        </div>
      </footer>
    </div>
  )
}
