import SiteChrome from '@/components/SiteChrome';
import TeamSection from '@/components/TeamSection';
import Footer from '@/components/Footer';
import RfqModal from '@/components/RfqModal';
import Toast from '@/components/Toast';

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#007CC2]/20 selection:text-[#007CC2]">
      <SiteChrome />
      <div className="pt-[70px] md:pt-[155px] flex-1 flex flex-col bg-slate-50">
        <main className="flex-1 flex flex-col">
          <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 text-center">
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Our Team – <span className="text-[#007CC2]">Cutting Tools Experts in Gurugram</span>
              </h1>
            </div>
          </div>
          <TeamSection />
        </main>
      </div>
      <Footer />
      <RfqModal />
      <Toast />
    </div>
  );
}
