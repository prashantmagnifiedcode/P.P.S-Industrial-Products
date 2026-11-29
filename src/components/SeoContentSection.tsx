import Link from 'next/link';
import { ArrowUpRight, Cog, Crosshair, Disc3, Drill, Hexagon, Ruler, Triangle, Wrench, type LucideIcon } from 'lucide-react';
import { SITE, toJsonLd } from '@/lib/site';

// Server-rendered, keyword-rich content block. Search engines rank pages on crawlable text:
// this section targets the queries buyers actually type ("cutting tools supplier Gurugram",
// "carbide inserts dealer", "TNMG 160408 price"...) and answers them with real, useful copy.

const CATEGORIES: { title: string; icon: LucideIcon; href: string; text: string }[] = [
  {
    title: 'Carbide Turning Inserts',
    icon: Triangle,
    href: '/tooling/tnmg-cnmg-wnmg-inserts',
    text: 'TNMG 160408, CNMG 120408, WNMG 080408 and DNMG / VNMG finishing inserts in CVD & PVD grades for steel, stainless and cast iron.',
  },
  {
    title: 'Milling Inserts & Face Mills',
    icon: Hexagon,
    href: '/tooling/apmt-face-mills',
    text: 'APMT 1135 / 1604 inserts with BAP 300R & 400R cutter bodies for true 90° shoulder milling on VMCs.',
  },
  {
    title: 'Threading & Grooving Inserts',
    icon: Crosshair,
    href: '/inserts',
    text: '16ER / 16IR threading inserts, MGMN grooving and parting inserts with matching blades and tool holders.',
  },
  {
    title: 'Solid Carbide End Mills',
    icon: Cog,
    href: '/tooling/solid-carbide-end-mills',
    text: '2 & 4-flute flat and ball-nose end mills with AlTiN / Nano coatings for high-speed and hard milling.',
  },
  {
    title: 'Drills, U-Drills & Taps',
    icon: Drill,
    href: '/tooling/indexable-u-drills',
    text: 'Indexable U-drills (2D–5D), HSS-Co jobber drills, centre drills, carbide reamers and HSSE taps.',
  },
  {
    title: 'Tool Holders & ER Collets',
    icon: Wrench,
    href: '/tooling/bt40-bt50-spindle-chucks',
    text: 'BT40 / BT50 collet chucks, side-lock holders, pull studs, ER11–ER40 collets and clamping nuts.',
  },
  {
    title: 'Boring Bars',
    icon: Ruler,
    href: '/tooling/carbide-boring-bars-adapters',
    text: 'Steel and solid carbide boring bars with through-coolant for deep internal turning up to 7xD.',
  },
  {
    title: 'Abrasives, Burrs & Deburring',
    icon: Disc3,
    href: '/#pferd',
    text: 'PFERD cut-off wheels, flap discs and carbide burrs, CP Grat-Ex & Shaviv deburring tools, Jaldhara saw blades.',
  },
];

const FAQS = [
  {
    q: 'Where can I buy carbide inserts and cutting tools in Gurugram?',
    a: `P.P.S Industrial Products stocks carbide inserts, end mills, drills, tool holders and abrasives at our depot near Sector 5, Gurugram (Haryana 122001). Walk in Mon–Sat 8:30 AM – 7:30 PM, or call / WhatsApp ${SITE.phoneDisplay} for an instant quote.`,
  },
  {
    q: 'Do you deliver cutting tools outside Gurugram?',
    a: 'Yes. We serve Manesar, IMT, Bawal, Dharuhera, Faridabad, Delhi, Noida and dispatch pan-India by courier — most in-stock orders are dispatched the same day.',
  },
  {
    q: 'Which brands of cutting tools do you supply?',
    a: `We are an authorized dealer for ${SITE.brands.join(', ')}. All tools are 100% genuine and supplied with a GST invoice.`,
  },
  {
    q: 'Which insert should I use – TNMG, CNMG or WNMG?',
    a: 'CNMG (80° diamond, 4 edges) is the best all-rounder for roughing and facing. WNMG (trigon, 6 edges) gives the lowest cost per edge on general turning. TNMG (triangle, 6 edges) suits profiling and lighter cuts. Choose the grade by ISO material group: P for steel, M for stainless, K for cast iron.',
  },
  {
    q: 'Do you offer bulk pricing for CNC machine shops and OEMs?',
    a: 'Yes. We give volume pricing, monthly supply contracts and free tooling advice for CNC job shops, auto-component manufacturers and OEM vendors. Send your requirement through the RFQ form or WhatsApp for a quote within hours.',
  },
];

const AREAS = ['Gurugram', 'Manesar', 'IMT Manesar', 'Udyog Vihar', 'Bawal', 'Dharuhera', 'Faridabad', 'Delhi', 'Noida', 'Sonipat', 'Rewari', 'Pan India'];

export default function SeoContentSection() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section id="cutting-tools-gurugram" className="bg-white border-b border-slate-200 py-14 sm:py-20" aria-labelledby="seo-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-10">
          <h1 id="seo-heading" className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Cutting Tools &amp; Carbide Inserts Supplier in{' '}
            <span className="bg-gradient-to-r from-[#007CC2] to-[#004f7c] bg-clip-text text-transparent">Gurugram</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Since {SITE.foundingYear}, P.P.S Industrial Products has been the go-to cutting tools dealer for CNC machine shops,
            auto-component makers and toolrooms across Gurugram, Manesar and Delhi NCR. We stock turning, milling, threading
            and grooving inserts, solid carbide end mills, drills, tool holders and abrasives from authorized brands — with
            expert application support and same-day dispatch across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                href={c.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-pps-border hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pps-blue focus-visible:ring-offset-2"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-pps-blue to-pps-deep transition-transform duration-300 group-hover:scale-x-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-pps-light opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pps-tint text-pps-blue ring-1 ring-pps-border transition-colors duration-300 group-hover:bg-pps-blue group-hover:text-white group-hover:ring-pps-blue">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-300 transition-colors group-hover:text-pps-border" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="relative mt-5 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-pps-blue">
                  {c.title}
                </h2>
                <p className="relative mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.text}</p>

                <span className="relative mt-5 inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-sm font-semibold text-pps-blue">
                  Explore range
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-semibold text-slate-900">
                    <h3 className="font-semibold">{f.q}</h3>
                    <span className="text-[#007CC2] text-xl leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#007CC2] to-[#006aa6] text-white p-6 space-y-4 h-fit shadow-sm">
            <h2 className="text-lg font-black">Areas We Serve</h2>
            <ul className="flex flex-wrap gap-2">
              {AREAS.map((a) => (
                <li key={a} className="rounded-full bg-white/15 ring-1 ring-white/20 px-3 py-1 text-xs font-semibold">{a}</li>
              ))}
            </ul>
            <p className="text-sm text-white/90">Need a tool today? Get a price in minutes.</p>
            <div className="flex flex-wrap gap-2">
              <a href={`tel:${SITE.phone}`} className="rounded-lg bg-white text-[#007CC2] hover:bg-sky-50 px-4 py-2 text-sm font-bold">
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={`${SITE.whatsapp}?text=${encodeURIComponent('Hi, I need a quote for cutting tools.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-sm font-bold"
              >
                WhatsApp Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
