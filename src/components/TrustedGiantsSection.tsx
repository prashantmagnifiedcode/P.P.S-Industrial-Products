import React from 'react';
import Image from 'next/image';

interface TrustedCompany {
  name: string;
  logo: string;
  sector: string;
}

const TRUSTED_COMPANIES: TrustedCompany[] = [
  {
    name: 'Maruti Suzuki',
    logo: 'https://ik.imagekit.io/uw4r6sxqx/maruti-suzuki.jpg',
    sector: 'Automotive OEM',
  },
  {
    name: 'Hero MotoCorp',
    logo: 'https://i.pinimg.com/736x/54/2f/00/542f00ae4cf7c385dadb921e739432c9.jpg',
    sector: 'Two-Wheeler OEM',
  },
  {
    name: 'JTEKT India Limited',
    logo: 'https://d316yk9f1zluhf.cloudfront.net/652545d7cb207400016001b0-1.jpg',
    sector: 'Precision Components',
  },
  {
    name: 'DENSO Group',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPOy8kJU54yZOMhVPi-0595JD7gonNuZ8fKg&s',
    sector: 'Global Tier-1 Supplier',
  },
  {
    name: 'VE Commercial Vehicles',
    logo: 'https://www.dpkgroup.in/images/eicher.png',
    sector: 'Commercial Vehicles',
  },
];

export default function TrustedGiantsSection() {
  return (
    <section
      className="py-8 sm:py-12 bg-gradient-to-br from-[#005688] via-[#007CC2] to-[#00436a] text-white border-b border-[#00436a] relative overflow-hidden"
      id="trusted-manufacturers"
      aria-labelledby="trusted-giants-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8 pb-4 border-b border-white/20">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#bde2f5]" />
              <h2
                id="trusted-giants-heading"
                className="text-xs sm:text-sm font-black uppercase tracking-wider text-white leading-none"
              >
                Trusted by the Manufacturing Giants
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#e1f2fa] font-medium pl-4.5 leading-relaxed">
              We take pride in powering the high-precision production lines of India&apos;s leading automotive and manufacturing powerhouses.
            </p>
          </div>
        </div>

        {/* 5-Card Client Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {TRUSTED_COMPANIES.map((client, idx) => (
            <div
              key={client.name}
              className={`group bg-white rounded-2xl border border-[#bde2f5] hover:border-white p-3.5 sm:p-4 flex flex-col justify-between items-center text-center shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#007CC2] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="w-full h-14 sm:h-16 flex items-center justify-center my-1 px-2 transition-transform duration-300 ease-out group-hover:scale-105">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={160}
                  height={56}
                  unoptimized
                  className="h-10 sm:h-12 w-auto max-w-[140px] object-contain"
                />
              </div>

              <div className="w-full pt-2.5 border-t border-slate-100 space-y-0.5">
                <h3 className="text-xs sm:text-[13px] font-black text-slate-900 group-hover:text-[#007CC2] transition-colors truncate">
                  {client.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 truncate">
                  {client.sector}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
