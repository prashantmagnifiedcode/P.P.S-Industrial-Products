// Server Component: static sections render as plain HTML (fully crawlable, no JS shipped),
// only interactive pieces (header, hero slider, catalog, contact form) hydrate on the client.
import SiteChrome from '@/components/SiteChrome';
import HeroSection from '@/components/HeroSection';
import PartnersSection from '@/components/PartnersSection';
import TrustedGiantsSection from '@/components/TrustedGiantsSection';
import SeoContentSection from '@/components/SeoContentSection';
import AboutSection from '@/components/AboutSection';
import CuttingInsertsHomeSection from '@/components/CuttingInsertsHomeSection';
import LexustecSection from '@/components/LexustecSection';
import ProductCatalogSection from '@/components/ProductCatalogSection';
import PferdSection from '@/components/PferdSection';
import JaldharaSection from '@/components/JaldharaSection';
import HittcoSection from '@/components/HittcoSection';
import TeamSection from '@/components/TeamSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import RfqModal from '@/components/RfqModal';
import Toast from '@/components/Toast';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#007CC2]/20 selection:text-[#007CC2]">

      {/* 1. Permanently Fixed TopBar + Header Container (Never scrolls away) */}
      <SiteChrome />

      {/* 2. Main Content Canvas with dynamic top padding for fixed header */}
      <div className="pt-[70px] md:pt-[155px] flex-1 flex flex-col bg-slate-950">

        {/* Sequence designed for maximum B2B reach, instant credibility & conversion */}
        <main className="flex-1 flex flex-col -mt-px">

          {/* 1. Hero Section: High-converting headline, CTAs, trust stats, and cutting tool imagery */}
          <HeroSection />

          {/* 2. Authorized Brand Partners: Instant trust building right below hero */}
          <PartnersSection />

          {/* 2b. Trusted by the Manufacturing Giants */}
          <TrustedGiantsSection />

          {/* 3. SEO: H1 + category hub links + FAQ (FAQPage schema) targeting "cutting tools Gurugram" searches */}
          <SeoContentSection />

          {/* 4. About Us: Company story since 2010, Sector 5 depot, and collet milling photography */}
          <AboutSection />

          {/* 5. Cutting Inserts Section (server-rendered: the large inserts dataset never ships to the browser) */}
          <CuttingInsertsHomeSection />

          {/* 6. Lexustec Cutting Tools Showcase */}
          <LexustecSection />

          {/* 7. Products Showcase: CP GRAT-EX deburring & countersink systems */}
          <ProductCatalogSection />

          {/* 8. PFERD Germany: Authorized Dealer Showcase */}
          <PferdSection />

          {/* 9. We Sell Blades: Jaldhara Small Tools Precision Blades Showcase */}
          <JaldharaSection />

          {/* 10. Hittco Tools: Precision HSS & Solid Carbide Tooling */}
          <HittcoSection />

          {/* 11. Support Network & Team Section */}
          <TeamSection />


          {/* 13. Contact & Facility Locator Section */}
          <ContactSection />

        </main>

        {/* Comprehensive Modern Footer */}
        <Footer />

      </div>

      {/* Global Interactive B2B Quotation Modal & Toast Notification */}
      <RfqModal />
      <Toast />
    </div>
  );
}
