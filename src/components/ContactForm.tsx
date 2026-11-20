'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, MessageCircle } from 'lucide-react';
import { SITE } from '@/lib/site';

const SUBJECTS = [
  'Carbide Inserts & Tooling Quote',
  'CNC Collets & Tool Holders',
  'End Mills, Drills & Taps',
  'Abrasives & Deburring Tools',
  'Urgent Breakdown / Line-Stop Requirement',
  'Dealership & Wholesale Sourcing',
  'General Inquiry',
];

const EMPTY = { name: '', phone: '', email: '', company: '', subject: SUBJECTS[0], message: '' };

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#007CC2] focus:ring-2 focus:ring-[#007CC2]/15';
const labelCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

/** Quote / contact form. Leads are posted to /api/quick-lead; the success state offers WhatsApp for a faster reply. */
export default function ContactForm({ source = 'Contact Form' }: { source?: string }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [refId, setRefId] = useState('');

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const whatsappText = encodeURIComponent(
    `Hi P.P.S Industrial Products,\n\nName: ${form.name}\nCompany: ${form.company || '-'}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}${refId ? `\n\nRef: ${refId}` : ''}`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/quick-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: form.phone,
          name: form.name,
          email: form.email,
          company: form.company,
          subject: form.subject,
          requirement: form.message,
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not send your inquiry.');
      setRefId(data.refId);
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your inquiry.');
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="text-lg font-bold text-slate-900">Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}. We&rsquo;ve received your inquiry.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Our sales team will call you back on <strong>{form.phone}</strong> during business hours. Reference: <strong>{refId}</strong>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`${SITE.whatsapp}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fb457]"
          >
            <MessageCircle size={16} /> Also send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(EMPTY);
              setStatus('idle');
            }}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Full name <span className="text-rose-500">*</span></label>
          <input id="cf-name" required autoComplete="name" value={form.name} onChange={set('name')} className={inputCls} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelCls}>Phone / WhatsApp <span className="text-rose-500">*</span></label>
          <input id="cf-phone" type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} className={inputCls} placeholder="+91 98XXX XXXXX" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>Email</label>
          <input id="cf-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="cf-company" className={labelCls}>Company</label>
          <input id="cf-company" autoComplete="organization" value={form.company} onChange={set('company')} className={inputCls} placeholder="Company / machine shop" />
        </div>
      </div>

      <div>
        <label htmlFor="cf-subject" className={labelCls}>What do you need?</label>
        <div className="relative">
          <select id="cf-subject" value={form.subject} onChange={set('subject')} className={`${inputCls} appearance-none pr-9 cursor-pointer`}>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelCls}>Requirement details <span className="text-rose-500">*</span></label>
        <textarea
          id="cf-message"
          required
          rows={5}
          maxLength={2000}
          value={form.message}
          onChange={set('message')}
          className={`${inputCls} resize-y`}
          placeholder="e.g. CNMG 120408 grade for steel – 50 pcs, ER32 collet set, BT40 holder…"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-rose-200">
          {error} You can also call us on {SITE.phoneDisplay}.
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">We reply within business hours. Your details are only used to respond to this inquiry.</p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#007CC2] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#006aa6] disabled:opacity-70"
        >
          {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : null}
          {status === 'sending' ? 'Sending…' : 'Send inquiry'}
          {status !== 'sending' && <ArrowRight size={16} />}
        </button>
      </div>
    </form>
  );
}
