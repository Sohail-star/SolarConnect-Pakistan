import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mockData';
import { useAppStore } from '../../services/appStore';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <p className="text-xs font-semibold text-[#0866D9]">About SolarConnect Pakistan</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#102B50]">
          Making Clean Solar Investment &amp; Maintenance Transparent Across Pakistan
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Rising electricity tariffs across LESCO, IESCO, KE, MEPCO, and FESCO make rooftop solar one of the smartest long-term investments for Pakistani families and businesses. Yet buyers often face opaque pricing, unverified installers, and zero after-sales support. SolarConnect Pakistan brings discovery, package comparison, installation booking, and long-term maintenance into one unified portal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            title: 'For Homeowners & SMEs',
            desc: 'Estimate required kW capacity, compare 3kW to 15kW packages side by side, book installations, and manage warranties and panel cleaning.',
          },
          {
            title: 'For Solar EPC Companies',
            desc: 'Showcase verified credentials, publish standardized packages, respond to quotation requests, and manage field maintenance teams.',
          },
          {
            title: 'Governance & Quality',
            desc: 'Dedicated Admin and Super Admin portals oversee company verification, package approvals, complaint resolution, and platform analytics.',
          },
        ].map((card) => (
          <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50]">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#EFF6FF] rounded-2xl border border-[#0866D9]/20 p-6 text-sm text-[#102B50]">
        <p className="font-semibold">Demonstration Notice</p>
        <p className="mt-1 text-slate-600">
          This application is a complete frontend demonstration built with realistic mock Pakistani data and local React state, structured cleanly for future Supabase Auth and PostgreSQL integration.
        </p>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { settings, showToast } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Islamabad');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Your message has been logged (demo).');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#102B50]">Contact SolarConnect Pakistan</h1>
        <p className="text-sm text-slate-600 mt-1">Questions about solar packages, company onboarding, or maintenance support?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#0866D9] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500">Helpline &amp; WhatsApp</p>
                <p className="text-sm font-bold text-[#102B50] font-mono-num">{settings.supportPhone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#0866D9] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500">Email Support</p>
                <p className="text-sm font-bold text-[#102B50]">{settings.supportEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0866D9] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-500">Head Office (Demo)</p>
                <p className="text-sm font-bold text-[#102B50]">Jinnah Avenue, Blue Area, Islamabad, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
          {sent ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
              <h2 className="text-xl font-bold text-[#102B50]">Message Received (Demo)</h2>
              <p className="text-sm text-slate-600">Our regional coordinator team will reach out within 1 business day.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">How can we help?</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-[#102B50] mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-slate-600 mb-8">
        Everything Pakistani consumers and installers ask about solar pricing, net metering, and maintenance.
      </p>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-bold text-[#102B50]">{item.question}</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
