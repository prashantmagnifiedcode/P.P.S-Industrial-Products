'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { SITE } from '@/lib/site';
import {  
  Mail, 
  Phone,    
  ArrowRight,  
  Info, 
  Crosshair, 
  MapPin, 
  Clock, 
  ExternalLink,
  MessageCircle,
  Copy,
  Check
} from 'lucide-react';

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState<'details' | 'locate'>('details');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section className="w-full bg-slate-50/70 border-b border-slate-200 py-16 sm:py-24 relative overflow-hidden" id="contact">
      
      {/* 1. Precision CNC & Cutting Tools Background Illustration (Brand Colors) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-50 sm:opacity-60 mix-blend-multiply">
        <Image
          src="/contact-illustration.jpg"
          alt="P.P.S Precision Cutting Tools & Industrial Infrastructure"
          fill
          sizes="100vw"
          className="object-cover object-top sm:object-center select-none"
        />
        {/* Soft edge-blending gradient overlay to ensure perfect card contrast and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/70 via-white/20 to-slate-50/80" />
      </div>

      {/* Precision Coordinate Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-[radial-gradient(ellipse_at_top,#007CC215,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#007CC208_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section: High-Clarity Headline & Fast-Track Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Let&rsquo;s Start a <span className="bg-gradient-to-r from-[#007CC2] via-[#006aa6] to-[#004f7c] bg-clip-text text-transparent">Conversation</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Drop your requirements below for factory-direct tooling quotes, emergency NCR buffer dispatches, or locate our Gurugram central depot.
          </p>
        </div>

        {/* Main Grid: Form (Left) & Contact Details (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Focused High-Conversion Form Card */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 p-6 sm:p-9 shadow-sm hover:shadow-md transition-shadow">
            
            {/* Quick WhatsApp Alternative Banner (Huge B2B Friction Reducer) */}
            <div className="mb-6 p-3.5 px-4 rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-emerald-950 font-medium">
                <div className="w-7 h-7 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <MessageCircle size={16} />
                </div>
                <div>
                  <span className="font-bold text-emerald-900">Need Immediate Pricing? </span>
                  <span className="text-emerald-700">Chat directly with tooling engineers on WhatsApp</span>
                </div>
              </div>
              <a
                href="https://wa.me/919350509134?text=Hi%20PPS%2C%20I%20would%20like%20to%20get%20a%20cutting%20tools%20quotation."
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-2xs transition-colors shrink-0 flex items-center gap-1.5"
              >
                <span>WhatsApp Now</span>
                <ArrowRight size={12} />
              </a>
            </div>

            <ContactForm source="Homepage Contact Section" />
          </div>

          {/* Right Column: Direct Contact & Hours Card */}
          <div className="lg:col-span-5 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            
            {/* Top Switcher Tabs: Details vs Locate Us */}
            <div className="p-1 rounded-2xl bg-slate-100 border border-slate-200 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'details'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Info size={14} className={activeTab === 'details' ? 'text-[#007CC2]' : 'text-slate-400'} />
                <span>Details</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('locate')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'locate'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Crosshair size={14} className={activeTab === 'locate' ? 'text-[#007CC2]' : 'text-slate-400'} />
                <span>Locate Us</span>
              </button>
            </div>

            {/* Tab 1: Details Active */}
            {activeTab === 'details' ? (
              <div className="space-y-6">
                
                {/* Direct Contact Cards */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Direct Contact Desk
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live Support</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* Call Us */}
                    <div className="p-3.5 px-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#007CC2] transition-colors flex items-center justify-between gap-3 group shadow-2xs">
                      <a href="tel:+919350509134" className="flex items-center gap-3.5 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#f0f8fc] border border-[#bde2f5] text-[#007CC2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Phone size={17} />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Call Us
                          </div>
                          <div className="text-sm font-black text-slate-900 group-hover:text-[#007CC2] transition-colors">
                            +91 93505 09134
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy('+919350509134', 'phone')}
                        title="Copy phone number"
                        className="p-2 rounded-lg text-slate-400 hover:text-[#007CC2] hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        {copiedPhone ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    {/* Email Us */}
                    <div className="p-3.5 px-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#007CC2] transition-colors flex items-center justify-between gap-3 group shadow-2xs">
                      <a href="mailto:ppsindustrialproducts@yahoo.in" className="flex items-center gap-3.5 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#f0f8fc] border border-[#bde2f5] text-[#007CC2] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Mail size={17} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Email Us
                          </div>
                          <div className="text-sm font-black text-slate-900 group-hover:text-[#007CC2] transition-colors truncate">
                            ppsindustrialproducts@yahoo.in
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopy('ppsindustrialproducts@yahoo.in', 'email')}
                        title="Copy email address"
                        className="p-2 rounded-lg text-slate-400 hover:text-[#007CC2] hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        {copiedEmail ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    {/* Headquarters */}
                    <div className="p-3.5 px-4 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-3.5 shadow-2xs">
                      <div className="w-10 h-10 rounded-xl bg-[#f0f8fc] border border-[#bde2f5] text-[#007CC2] flex items-center justify-center shrink-0">
                        <MapPin size={17} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Headquarters &amp; Central Depot
                        </div>
                        <div className="text-xs font-bold text-slate-900 leading-snug">
                          {SITE.addressLines.join(' ')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                      <Clock size={14} className="text-[#007CC2]" />
                      <span className="uppercase tracking-wider">Business Hours</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">Indian Standard Time (IST)</span>
                  </div>

                  {/* Business hours */}
                  <div className="bg-[#0B1528] rounded-2xl p-5 border border-slate-800 text-white shadow-inner space-y-3">
                    {SITE.hours.map((h) => (
                      <div key={h.days} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-300">{h.days}</span>
                        <span className={h.time === 'Closed'
                          ? 'px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-[11px]'
                          : 'px-2.5 py-1 rounded-md bg-slate-800/90 text-slate-100 font-bold tracking-wide'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              /* Tab 2: Locate Us (Map & Directions) */
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-[270px] bg-slate-100 shadow-inner">
                  <iframe
                    title="P.P.S Industrial Products Location"
                    src={SITE.mapsEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">Sector 5 Central Depot</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Main Sheetla Mata Road, Gurugram • Pan India Dispatch Hub
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Sheetla+Mata+Road+Sector+5+Gurugram+122001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#007CC2] hover:bg-[#006aa6] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors shrink-0"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
