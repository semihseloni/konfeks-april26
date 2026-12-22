
"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { localePaths } from "@/lib/site-locales";

const LINKEDIN_URL = "https://www.linkedin.com/company/konfeks-textile/";
const MSSNG_URL = "https://mssng-pieces.com";
const DECK_LINK = "mailto:info@konfeks.net?subject=Request%20company%20presentation&body=Please%20send%20the%20latest%20company%20deck.";
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID as string | undefined;

type Lang = "en" | "es" | "de";

const COPY = {
  en: {
    nav: { about: "About", solutions: "Solutions", capabilities: "Capabilities", why: "Why Konfeks", contact: "Contact" },
    heroBadgeA: "Global Textile Manufacturing Partner",
    heroBadgeB: "TR • UZ • CN Hubs",
    heroH1: "One team for every problem in textiles.",
    heroP:
      "Turkey covers all categories with the fastest turns and quantity freedom; Uzbekistan focuses on cotton-based programs; China specializes in polyester-based activewear projects.",
    ctaStart: "Start a project",
    ctaCapabilities: "See capabilities",
    tags: ["MOQ 500–700", "Lead time 6–8 weeks", "BSCI/SEDEX partner sewing", "Woven • Knits • Jersey • Fleece"],
    aboutH2: "Built for speed, priced for scale",
    aboutP:
      "Since 1998, Konfeks has produced for European retailers and DTC brands. Flexible model: in-house cutting/press/packing/samples; sewing via audited partners. TR for speed & quantity freedom, UZ for cotton programs, CN for polyester activewear.",
    stat1k: "Monthly capacity (scalable)", stat1v: "35,000+ pcs",
    stat2k: "Core markets", stat2v: "FR • UK • NL • ES • US",
    stat3k: "Founded", stat3v: "1998",
    quickFacts: {
      title: "Quick Facts",
      items: [
        "Private, owner-managed company",
        "Casualwear • Loungewear • Basics • Fast fashion",
        "Certifications via partners: BSCI/SEDEX, GRS, GOTS (on request)",
        "EU logistics: EAN-128 cartons, palletized shipments",
        "Hanging shipments; localized labels",
      ],
    },
    solutionsH2: "End-to-end solutions",
    solutionCards: [
      { t: "Design & Sampling", d: "Moodboards, tech packs, fit iterations. Rapid sampling with feedback." },
      { t: "Sourcing & Manufacturing", d: "Turkey speed + Uzbekistan value + China polyester activewear." },
      { t: "Quality & Compliance", d: "BSCI/SEDEX partners, inline checks, AQL final, carton labeling." },
    ],
    capabilitiesH2: "Capabilities",
    capabilities: [
      "Knits & Jersey (t-shirts, dresses, polos)",
      "Fleece & Loungewear (hoodies, joggers, sets)",
      "Woven basics (shirts, light outer, bottoms)",
      "Embroidery, print, appliqué, jacquard",
      "Sustainable fibers (GRS, GOTS on request)",
      "Packaging: hangers, EAN-128, palletized",
    ],
    typicalProgram: {
      title: "Typical Program",
      steps: [
        "Brief & target price alignment",
        "Samples in 7–10 days",
        "Confirmed MOQ 500–700 per style",
        "Bulk lead time 6–8 weeks",
        "Final QC + compliant packing",
        "EU delivery terms as agreed",
      ],
      cta: "Request a quote",
    },
    whyH2: "Why brands choose Konfeks",
    why: [
      { t: "One partner, multiple hubs", d: "TR for speed & all categories; UZ for cotton; CN for polyester activewear — one team." },
      { t: "Design-savvy", d: "Trend-appropriate ideas that respect your brand DNA. We build our own label, ", dLink: "MSSNG Pieces", dEnd: ", so we know your side of the table." },
      { t: "Transparent pricing", d: "Clear costings, flexible MOQs, long-term partnerships." },
      { t: "Compliance & quality", d: "Audited partners, consistent fabrics, disciplined inline checks." },
      { t: "Scalable capacity", d: "35k+ monthly today, expandable on demand." },
      { t: "Operational detail", d: "From hangers to EAN-128 labels and pallets—we sweat the logistics." },
    ],
    contactH2: "Let’s build your next program",
    contactP: "Share targets, quantities, and timing—we’ll respond with a clear plan within one business day.",
    form: { name: "Name", email: "Email", company: "Company / Brand", message: "Tell us about your styles, target FOB, qty, timeline", send: "Send", agree: "By submitting, you agree to be contacted by Konfeks. We’ll only use your info to reply to this inquiry." },
    footer: { email: "Email", linkedin: "LinkedIn", deck: "Request company presentation" },
  },
  es: {
    nav: { about: "Quiénes somos", solutions: "Soluciones", capabilities: "Capacidades", why: "Por qué Konfeks", contact: "Contacto" },
    heroBadgeA: "Socio global de fabricación textil",
    heroBadgeB: "Centros en TR • UZ • CN",
    heroH1: "Un solo equipo para cada problema textil.",
    heroP:
      "Turquía cubre todas las categorías con los giros más rápidos y libertad de cantidad; Uzbekistán se centra en programas de algodón; China está dedicada a proyectos de activewear de poliéster.",
    ctaStart: "Iniciar un proyecto",
    ctaCapabilities: "Ver capacidades",
    tags: ["MOQ 500–700", "Plazo 6–8 semanas", "Confección BSCI/SEDEX", "Tejido plano • Punto • Jersey • Felpa"],
    aboutH2: "Hecho para la velocidad, con precio para escalar",
    aboutP:
      "Desde 1998, Konfeks produce para minoristas europeos y marcas DTC. Modelo flexible: corte/plancha/packing/muestras internas; confección con fábricas auditadas. TR para velocidad y libertad de cantidad; UZ para algodón; CN para activewear de poliéster.",
    stat1k: "Capacidad mensual (escalable)", stat1v: "35.000+ uds",
    stat2k: "Mercados clave", stat2v: "FR • UK • NL • ES • EE. UU.",
    stat3k: "Fundación", stat3v: "1998",
    quickFacts: {
      title: "Datos clave",
      items: [
        "Empresa privada y gestionada por sus dueños",
        "Casual • Homewear • Básicos • Fast fashion",
        "Certificaciones: BSCI/SEDEX, GRS, GOTS (a solicitud)",
        "Logística UE: cajas EAN-128, envíos paletizados",
        "Envíos colgados; etiquetas locales",
      ],
    },
    solutionsH2: "Soluciones integrales",
    solutionCards: [
      { t: "Diseño y muestrario", d: "Moodboards, fichas técnicas, fitting ágil. Muestras rápidas con feedback." },
      { t: "Aprovisionamiento y fabricación", d: "Velocidad TR + valor UZ + activewear de poliéster en CN." },
      { t: "Calidad y cumplimiento", d: "Socios BSCI/SEDEX, controles en proceso, AQL final, etiquetado de cajas." },
    ],
    capabilitiesH2: "Capacidades",
    capabilities: [
      "Punto y jersey (camisetas, vestidos, polos)",
      "Felpa y homewear (sudaderas, joggers, conjuntos)",
      "Tejido básico (camisas, outer ligero, pantalones)",
      "Bordado, estampación, apliques, jacquard",
      "Fibras sostenibles (GRS, GOTS a solicitud)",
      "Embalaje: perchas, EAN-128, paletizado",
    ],
    typicalProgram: {
      title: "Programa típico",
      steps: [
        "Brief y alineación de precio objetivo",
        "Muestras en 7–10 días",
        "MOQ confirmado 500–700 por estilo",
        "Plazo de producción 6–8 semanas",
        "QC final + embalaje conforme",
        "Términos de entrega UE según acuerdo",
      ],
      cta: "Solicitar cotización",
    },
    whyH2: "Por qué nos eligen las marcas",
    why: [
      { t: "Un socio, múltiples centros", d: "TR para todas las categorías y giros rápidos; UZ para algodón; CN para activewear de poliéster — un solo equipo." },
      { t: "Orientados al diseño", d: "Ideas acordes a la tendencia y a tu ADN de marca. Creamos nuestra propia marca, ", dLink: "MSSNG Pieces", dEnd: ", así que conocemos tu lado de la mesa." },
      { t: "Precios transparentes", d: "Costes claros, MOQs flexibles, relaciones a largo plazo." },
      { t: "Cumplimiento y calidad", d: "Socios auditados, tejidos consistentes, controles disciplinados." },
      { t: "Capacidad escalable", d: "35k+ al mes hoy, ampliable bajo demanda." },
      { t: "Detalle operativo", d: "De perchas a etiquetas EAN-128 y palés — cuidamos la logística." },
    ],
    contactH2: "Construyamos su próximo programa",
    contactP: "Comparta objetivos, cantidades y timing — responderemos con un plan claro en un día hábil.",
    form: { name: "Nombre", email: "Correo", company: "Empresa / Marca", message: "Háblenos de estilos, FOB objetivo, cantidades y plazos", send: "Enviar", agree: "Al enviar, acepta ser contactado por Konfeks. Solo usaremos su información para responder a esta consulta." },
    footer: { email: "Correo", linkedin: "LinkedIn", deck: "Solicitar presentación" },
  },
  de: {
    nav: { about: "Über uns", solutions: "Leistungen", capabilities: "Fähigkeiten", why: "Warum Konfeks", contact: "Kontakt" },
    heroBadgeA: "Globaler Textilfertigungspartner",
    heroBadgeB: "Standorte TR • UZ • CN",
    heroH1: "Ein Team für jedes Textilproblem.",
    heroP:
      "Die Türkei deckt alle Kategorien ab – mit den schnellsten Durchläufen und Mengenfreiheit; Usbekistan fokussiert Baumwollprogramme; China ist auf polyesterbasierte Activewear spezialisiert.",
    ctaStart: "Projekt starten",
    ctaCapabilities: "Fähigkeiten ansehen",
    tags: ["MOQ 500–700", "Lieferzeit 6–8 Wochen", "BSCI/SEDEX Nähpartner", "Gewebe • Strick • Jersey • Fleece"],
    aboutH2: "Für Geschwindigkeit gebaut, auf Skalierung ausgelegt",
    aboutP:
      "Seit 1998 produziert Konfeks für europäische Händler und DTC-Marken. Flexibles Modell: Zuschnitt/Bügeln/Verpackung/Muster intern; Nähen über auditierte Partner. TR für Tempo & Mengenfreiheit; UZ für Baumwolle; CN für polyesterbasierte Activewear.",
    stat1k: "Monatliche Kapazität (skalierbar)", stat1v: "35.000+ Stk",
    stat2k: "Kernmärkte", stat2v: "FR • UK • NL • ES • USA",
    stat3k: "Gegründet", stat3v: "1998",
    quickFacts: {
      title: "Kurzinfos",
      items: [
        "Privates, eigentümergeführtes Unternehmen",
        "Casual • Loungewear • Basics • Fast Fashion",
        "Zertifikate über Partner: BSCI/SEDEX, GRS, GOTS (auf Anfrage)",
        "EU-Logistik: EAN-128 Kartons, palettierte Sendungen",
        "Hängeversand; lokalisierte Labels",
      ],
    },
    solutionsH2: "End-to-End-Leistungen",
    solutionCards: [
      { t: "Design & Sampling", d: "Moodboards, Tech-Packs, Passform-Iterationen. Schnelles Sampling mit Feedback." },
      { t: "Sourcing & Fertigung", d: "Türkei-Speed + Usbekistan-Vorteil + China-Activewear (Polyester)." },
      { t: "Qualität & Compliance", d: "BSCI/SEDEX-Partner, Inline-Kontrollen, AQL-Finale, Kartonetiketten." },
    ],
    capabilitiesH2: "Fähigkeiten",
    capabilities: [
      "Strick & Jersey (T-Shirts, Kleider, Polos)",
      "Fleece & Loungewear (Hoodies, Jogger, Sets)",
      "Gewebte Basics (Hemden, leichte Outer, Hosen)",
      "Stickerei, Druck, Applikation, Jacquard",
      "Nachhaltige Fasern (GRS, GOTS auf Anfrage)",
      "Verpackung: Bügel, EAN-128, Palettierung",
    ],
    typicalProgram: {
      title: "Typischer Ablauf",
      steps: [
        "Briefing & Zielpreis-Abstimmung",
        "Muster in 7–10 Tagen",
        "Bestätigte MOQ 500–700 je Stil",
        "Bulk-Lieferzeit 6–8 Wochen",
        "Finale QC + konforme Verpackung",
        "EU-Lieferkonditionen nach Vereinbarung",
      ],
      cta: "Angebot anfordern",
    },
    whyH2: "Warum Marken Konfeks wählen",
    why: [
      { t: "Ein Partner, mehrere Standorte", d: "TR für alle Kategorien & schnellste Durchläufe; UZ für Baumwolle; CN für polyesterbasierte Activewear — ein Team." },
      { t: "Designkompetenz", d: "Trendgerechte Ideen, die eure Marken-DNA respektieren. Wir bauen eine eigene Marke auf, ", dLink: "MSSNG Pieces", dEnd: ", und kennen daher eure Seite des Tisches." },
      { t: "Transparente Preise", d: "Klare Kalkulationen, flexible MOQs, langfristige Partnerschaften." },
      { t: "Compliance & Qualität", d: "Auditierte Partner, konsistente Stoffe, disziplinierte Inline-Checks." },
      { t: "Skalierbare Kapazität", d: "Heute 35k+ monatlich, bedarfsgerecht erweiterbar." },
      { t: "Operatives Detail", d: "Von Bügeln bis EAN-128 und Paletten — wir kümmern uns um die Logistik." },
    ],
    contactH2: "Lassen Sie uns Ihr nächstes Programm aufsetzen",
    contactP: "Teilen Sie Ziele, Mengen und Timing — wir melden uns innerhalb eines Werktags mit einem klaren Plan.",
    form: { name: "Name", email: "E-Mail", company: "Unternehmen / Marke", message: "Stile, Ziel-FOB, Mengen, Zeitplan", send: "Senden", agree: "Mit dem Absenden stimmen Sie der Kontaktaufnahme durch Konfeks zu. Wir nutzen Ihre Daten nur zur Beantwortung dieser Anfrage." },
    footer: { email: "E-Mail", linkedin: "LinkedIn", deck: "Unternehmenspräsentation anfordern" },
  },
} as const;

type NavItem = { id: string; label: string };

function LogoMark() {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="h-8 w-8 rounded-xl bg-slate-900/90 shadow-sm flex items-center justify-center">
        <span className="text-white font-semibold">K</span>
      </div>
      <div className="tracking-[0.2em] font-semibold uppercase text-slate-900">Konfeks</div>
    </div>
  );
}

function AnchorLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <a href={`#${to}`} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
      {children}
    </a>
  );
}

function Section(
  { id, children, className = "" }:
  { id: string; children: React.ReactNode; className?: string }
) {
  return <section id={id} className={`scroll-mt-24 ${className}`}>{children}</section>;
}

function Stat({ k, v }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
      <div className="text-3xl font-bold tracking-tight">{v}</div>
      <div className="mt-1 text-sm text-slate-500">{k}</div>
    </div>
  );
}

function Badge({ children }: any) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
      {children}
    </span>
  );
}

export default function KonfeksLanding({ initialLang = "en" }: { initialLang?: Lang }) {
  const lang = initialLang;

  // Contact form state
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<null | "ok" | "err">(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = COPY[lang];
  const nav: NavItem[] = [
    { id: "about", label: t.nav.about },
    { id: "solutions", label: t.nav.solutions },
    { id: "capabilities", label: t.nav.capabilities },
    { id: "why", label: t.nav.why },
    { id: "contact", label: t.nav.contact },
  ];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true); setResult(null);
    try {
      const id = (FORMSPREE_ID || "").trim();
      if (id) {
        const res = await fetch(`https://formspree.io/f/${id}`, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("submit failed");
        setResult("ok");
        setForm({ name: "", email: "", company: "", message: "" });
      } else {
        const subject = encodeURIComponent("New inquiry from konfeks.net");
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nMessage:\n${form.message}`
        );
        window.location.href = `mailto:info@konfeks.net?subject=${subject}&body=${body}`;
        setResult("ok");
      }
    } catch {
      setResult("err");
    } finally {
      setSending(false);
    }
  }

  return (
    <div lang={lang} className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <LogoMark />
            <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
              {nav.map((n) => <AnchorLink key={n.id} to={n.id}>{n.label}</AnchorLink>)}
              <a href="#contact" className="ml-2 inline-flex items-center rounded-2xl px-4 py-2 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">{t.ctaStart}</a>
            </nav>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <select aria-label="Language" value={lang} onChange={(e) => window.location.assign(localePaths[e.target.value as Lang])} className="text-sm border rounded-xl px-2 py-1">
                <option value="en">EN</option>
                <option value="es">ES</option>
                <option value="de">DE</option>
              </select>
              <details className="konfeks-mobile-menu relative lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-center rounded-xl border p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-800" aria-label={lang === "de" ? "Menü" : lang === "es" ? "Menú" : "Menu"}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
                </summary>
                <nav className="konfeks-mobile-menu-panel absolute right-0 top-full z-50 mt-2 grid gap-1 rounded-2xl border border-slate-200 bg-white p-3 text-sm shadow-xl">
                  {nav.map((n) => <a key={n.id} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} href={`#${n.id}`} className="rounded-lg px-3 py-2 hover:bg-slate-50">{n.label}</a>)}
                  <a href="#contact" onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="mt-1 rounded-xl bg-slate-900 px-3 py-2 text-center font-semibold text-white">{t.ctaStart}</a>
                </nav>
              </details>
            </div>
          </div>
        </div>
        <a
          href="/in-season-apparel-sourcing-turkey"
          hrefLang="en"
          className="group block border-t border-emerald-900/10 bg-emerald-50 text-emerald-950 transition-colors hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-800"
        >
          <span className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 lg:px-8">
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm leading-snug">
              <span className="shrink-0 font-bold">Konfeks NEXT</span>
              <span>{lang === "de" ? "Kollektionslücken mit verfügbaren Stoffen schließen." : lang === "es" ? "Completa tu colección con tejidos en stock." : "Fill collection gaps with fabrics already in stock."}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-900 px-2.5 py-1.5 text-xs font-semibold text-white group-hover:bg-emerald-800 sm:px-3.5">
              {lang === "de" ? "So geht's" : lang === "es" ? "Ver cómo" : "See how"} <span aria-hidden="true">→</span>
            </span>
          </span>
        </a>
      </header>

      {/* HERO */}
      <Section id="home" className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                <span>{t.heroBadgeA}</span><span className="h-1 w-1 rounded-full bg-emerald-500"/><span>{t.heroBadgeB}</span>
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight leading-tight">{t.heroH1}</h1>
              <p className="mt-4 text-lg text-slate-600 max-w-xl">{t.heroP}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">{t.ctaStart}</a>
                <a href="#capabilities" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold border border-slate-300 hover:bg-slate-50">{t.ctaCapabilities}</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">{t.tags.map((x:string)=> <Badge key={x}>{x}</Badge>)}</div>
            </div>
            <figure className="konfeks-hero-media relative isolate m-0 min-w-0 overflow-hidden rounded-[1.5rem] bg-[#242d2c] ring-1 ring-black/10 lg:rounded-[2rem]">
              <Image
                src="/images/konfeks-textile-study.webp"
                alt={lang === "de" ? "Detailaufnahme geschichteter Stoffe mit unterschiedlichen Oberflächen" : lang === "es" ? "Detalle de tejidos superpuestos con distintas texturas" : "Close-up of layered fabrics with contrasting textures"}
                fill
                priority
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 95vw"
                className="object-cover object-center"
              />
              <div className="konfeks-hero-sample">
                <Image
                  src="/images/konfeks-zip-hoodie.webp"
                  alt={lang === "de" ? "Schwarzer Kapuzenpullover mit Reißverschluss und Kontrastnähten" : lang === "es" ? "Sudadera negra con cremallera y pespuntes en contraste" : "Black zip hoodie with contrast stitching, from Konfeks’ own label MSSNG Pieces"}
                  fill
                  sizes="(min-width: 1024px) 245px, 40vw"
                  className="object-cover object-[48%_36%]"
                />
                <span className="konfeks-hero-sample-label">{lang === "de" ? "Modellbeispiel" : lang === "es" ? "Ejemplo de prenda" : "Garment study"}</span>
              </div>
              <div className="konfeks-hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="konfeks-hero-curtain konfeks-hero-curtain-top" aria-hidden="true" />
              <div className="konfeks-hero-curtain konfeks-hero-curtain-side" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 pb-5 pt-12 text-[10px] font-semibold uppercase tracking-[0.19em] text-white sm:px-7 sm:pb-6">
                <span>{lang === "de" ? "Materialstudie" : lang === "es" ? "Estudio de materiales" : "Material study"}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-white/35" />
                <span>Konfeks</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.aboutH2}</h2>
              <p className="mt-4 text-slate-600 max-w-3xl">{t.aboutP}</p>
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                <Stat k={t.stat1k} v={t.stat1v} />
                <Stat k={t.stat2k} v={t.stat2v} />
                <Stat k={t.stat3k} v={t.stat3v} />
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
              <h3 className="font-semibold">{t.quickFacts.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">{t.quickFacts.items.map((i:string)=> <li key={i}>• {i}</li>)}</ul>
            </div>
          </div>
        </div>
      </Section>

      {/* SOLUTIONS */}
      <Section id="solutions" className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.solutionsH2}</h2>
            <div className="hidden sm:flex gap-2">{t.solutionCards.map((c:any)=> <Badge key={c.t}>{c.t}</Badge>)}</div>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {t.solutionCards.map((c:any) => (
              <div key={c.t} className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
                <h3 className="font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
          <a href="/apparel-sourcing-turkey-uzbekistan" hrefLang="en" className="mt-6 inline-block font-semibold text-slate-800 underline underline-offset-4">
            {lang === "de" ? "Beschaffung in der Türkei und Usbekistan vergleichen (EN)" : lang === "es" ? "Compara la producción en Turquía y Uzbekistán (EN)" : "Compare apparel sourcing in Turkey and Uzbekistan"}
          </a>
        </div>
      </Section>

      <Section id="konfeks-next" className="border-y border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">Konfeks NEXT</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">{lang === "de" ? "Modebeschaffung während der Saison" : lang === "es" ? "Sourcing de moda en plena temporada" : "In-season apparel sourcing in Turkey"}</h2>
            <p className="mt-2 max-w-2xl text-slate-600">{lang === "de" ? "Kollektionslücken mit verfügbaren Stoffen und einem abgestimmten Lieferplan schließen." : lang === "es" ? "Completa tu colección con tejidos en stock y un calendario de entrega confirmado." : "Fill a gap in your range with available fabrics and a delivery plan agreed before you commit."}</p>
          </div>
          <a href="/in-season-apparel-sourcing-turkey" hrefLang="en" className="shrink-0 self-start rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 md:self-auto">
            {lang === "de" ? "Mehr zu Konfeks NEXT (EN)" : lang === "es" ? "Conoce Konfeks NEXT (EN)" : "Explore Konfeks NEXT"}
          </a>
        </div>
      </Section>

      {/* CAPABILITIES */}
      <Section id="capabilities" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.capabilitiesH2}</h2>
              <ul className="mt-4 grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
                {t.capabilities.map((cap:string)=> <li key={cap} className="p-4 rounded-xl ring-1 ring-slate-200 bg-white">{cap}</li>)}
              </ul>
              <figure className="mt-6">
                <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-stone-200">
                  <Image
                    src="/images/konfeks-sampling-process.webp"
                    alt={lang === "de" ? "Stoff, Schnittmuster und Schere auf einem Arbeitstisch" : lang === "es" ? "Tejido, patrón y tijeras sobre una mesa de trabajo" : "Fabric, a paper pattern and shears on a sampling workbench"}
                    fill
                    sizes="(min-width: 1280px) 670px, (min-width: 1024px) 55vw, 95vw"
                    className="object-cover object-center"
                  />
                </div>
              </figure>
            </div>
            <div className="lg:col-span-5">
              <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-sm">
                <h3 className="font-semibold">{t.typicalProgram.title}</h3>
                <ul className="mt-3 space-y-2 text-sm/6">{t.typicalProgram.steps.map((s:string)=> <li key={s}>• {s}</li>)}</ul>
                <a href="#contact" className="mt-4 inline-flex items-center rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-semibold">{t.typicalProgram.cta}</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WHY */}
      <Section id="why" className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.whyH2}</h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.why.map((i:any) => (
              <div key={i.t} className="p-6 rounded-2xl bg-white ring-1 ring-slate-900/5 shadow-sm">
                <h3 className="font-semibold">{i.t}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {i.d}
                  {i.dLink && <a href={MSSNG_URL} target="_blank" rel="noopener" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900">{i.dLink}</a>}
                  {i.dEnd}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-white ring-1 ring-slate-900/5 shadow-sm">
            <div className="flex items-center justify-between gap-6 flex-wrap">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.contactH2}</h2>
                <p className="mt-2 text-slate-600">{t.contactP}</p>
              </div>
              <a href="mailto:info@konfeks.net" className="inline-flex items-center rounded-2xl px-5 py-3 text-sm font-semibold bg-slate-900 text-white shadow-sm hover:shadow-md">info@konfeks.net</a>
            </div>

            <form className="mt-6 grid sm:grid-cols-2 gap-4" onSubmit={onSubmit}>
              <input name="name" required value={form.name} onChange={(e)=>setForm(f=>({ ...f, name: e.target.value }))} className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20" placeholder={t.form.name}/>
              <input type="email" name="email" required value={form.email} onChange={(e)=>setForm(f=>({ ...f, email: e.target.value }))} className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20" placeholder={t.form.email}/>
              <input name="company" value={form.company} onChange={(e)=>setForm(f=>({ ...f, company: e.target.value }))} className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20 sm:col-span-2" placeholder={t.form.company}/>
              <textarea name="message" required value={form.message} onChange={(e)=>setForm(f=>({ ...f, message: e.target.value }))} className="min-h-[120px] rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/20 sm:col-span-2" placeholder={t.form.message}/>
              <button disabled={sending} aria-busy={sending} className="rounded-2xl bg-slate-900 text-white px-5 py-3 text-sm font-semibold hover:shadow-md sm:w-max disabled:opacity-60 disabled:cursor-not-allowed">{t.form.send}</button>
              {result === "ok" && (<p className="text-sm text-emerald-600 sm:col-span-2 mt-1">Thanks! We received your message.</p>)}
              {result === "err" && (<p className="text-sm text-red-600 sm:col-span-2 mt-1">Something went wrong. Please email <a className="underline" href="mailto:info@konfeks.net">info@konfeks.net</a>.</p>)}
              <p className="text-xs text-slate-500 sm:col-span-2">{t.form.agree}</p>
            </form>
          </div>

          <div className="mt-6 text-center text-xs text-slate-500">
            <a href={DECK_LINK} className="underline decoration-slate-300 underline-offset-2">{t.footer.deck}</a>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <LogoMark />
            <div className="text-xs text-slate-500">© {new Date().getFullYear()} Konfeks Tekstil. All rights reserved.</div>
            <div className="flex items-center gap-4 text-sm">
              <a href="mailto:info@konfeks.net" className="hover:underline">{t.footer.email}</a>
              <a href="/kvkk" className="hover:underline">KVKK</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:underline">{t.footer.linkedin}</a>
              <a href={MSSNG_URL} target="_blank" rel="noopener" className="hover:underline">MSSNG Pieces</a>
              <a href="/semih-seloni" className="hover:underline">Semih Seloni</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
