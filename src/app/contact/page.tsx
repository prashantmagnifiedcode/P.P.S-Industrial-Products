import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowUpRight, ShieldCheck, Truck, Wrench, BadgeCheck } from 'lucide-react';
import SiteChrome from '@/components/SiteChrome';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import RfqModal from '@/components/RfqModal';
import Toast from '@/components/Toast';
import { SITE } from '@/lib/site';

const CHANNELS = [
  {
    icon: Phone,
    label: 'Call sales',
    value: SITE.phoneDisplay,
    note: 'Mon–Sat, 8:30 AM – 7:30 PM',
    href: `tel:${SITE.phone}`,
    external: false,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with our team',
    note: 'Share drawings, photos or part numbers',
    href: `${SITE.whatsapp}?text=${encodeURIComponent('Hi P.P.S Industrial Products, I need a quote for cutting tools.')}`,
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: SITE.email,
    note: 'For RFQs, POs and documents',
    href: `mailto:${SITE.email}`,
    external: false,
  },
];

const ASSURANCES = [
  { icon: BadgeCheck, title: 'Authorized dealer', text: 'Genuine tools from Lexustec, Hittco, PFERD, CP Grat-Ex and more.' },
  { icon: ShieldCheck, title: 'GST invoice', text: 'GST-registered supplier with proper billing on every order.' },
  { icon: Truck, title: 'Express dispatch', text: 'Orders dispatched promptly across India.' },
  { icon: Wrench, title: 'Application support', text: 'Help choosing the right insert grade, geometry and cutting data.' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-[#007CC2]/20 selection:text-[#007CC2]">
      <SiteChrome />

      <div className="pt-[70px] md:pt-[155px] flex-1 flex flex-col">
        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-[#007CC2] to-[#006aa6] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pt-16 sm:pb-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-100">Contact us</p>
              <h1 className="mt-3 max-w-3xl text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Contact P.P.S Industrial Products
              </h1>
              <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/90 leading-relaxed">
                Cutting tools supplier in Gurugram since {SITE.foundingYear}. Send us your requirement for carbide inserts,
                end mills, drills or tool holders and our team will get back to you with price and availability.
              </p>
            </div>
          </section>

          {/* Contact channels — overlap the hero */}
          <section className="relative -mt-14 sm:-mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {CHANNELS.map(({ icon: Icon, label, value, note, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#007CC2]/50 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#007CC2]/10 text-[#007CC2]">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {label}
                        <ArrowUpRight size={15} className="text-slate-300 transition group-hover:text-[#007CC2]" />
                      </span>
                      <span className="mt-1 block truncate text-base font-semibold text-slate-900">{value}</span>
                      <span className="mt-0.5 block text-sm text-slate-500">{note}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Form + depot details */}
          <section className="py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Request a quote</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Tell us the part numbers, grade, material being machined and quantity. The more detail you share, the faster we can quote.
                </p>
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
                  <ContactForm source="Contact Page" />
                </div>
              </div>

              <aside className="lg:col-span-5 space-y-6">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <h2 className="text-lg font-bold text-slate-900">Visit our shop</h2>

                  <div className="mt-5 flex gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-[#007CC2]" />
                    <address className="not-italic text-sm leading-relaxed text-slate-700">
                      <strong className="block text-slate-900">{SITE.name}</strong>
                      {SITE.addressLines.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </address>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Clock size={18} className="mt-0.5 shrink-0 text-[#007CC2]" />
                    <dl className="w-full text-sm">
                      {SITE.hours.map((h) => (
                        <div key={h.days} className="flex justify-between gap-4 border-b border-slate-200 py-1.5 last:border-0">
                          <dt className="text-slate-600">{h.days}</dt>
                          <dd className={`font-semibold ${h.time === 'Closed' ? 'text-slate-400' : 'text-slate-900'}`}>{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#007CC2] hover:text-[#007CC2]"
                  >
                    Get directions <ArrowUpRight size={15} />
                  </a>
                </div>

                <div className="rounded-xl border border-slate-200 p-6">
                  <h2 className="text-lg font-bold text-slate-900">Why buy from us</h2>
                  <ul className="mt-4 space-y-4">
                    {ASSURANCES.map(({ icon: Icon, title, text }) => (
                      <li key={title} className="flex gap-3">
                        <Icon size={18} className="mt-0.5 shrink-0 text-[#007CC2]" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{title}</p>
                          <p className="text-sm text-slate-600">{text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          {/* Map */}
          <section className="pb-16 sm:pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                <iframe
                  title={`${SITE.name} location on Google Maps`}
                  src={SITE.mapsEmbed}
                  className="block h-[320px] sm:h-[420px] w-full grayscale hover:grayscale-0 transition-all duration-500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
      <RfqModal />
      <Toast />
    </div>
  );
}
