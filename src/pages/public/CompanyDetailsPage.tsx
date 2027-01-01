import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Phone, Star } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { CompanyEmblem } from '../../components/ui/SolarIllustrations';
import { StatusText } from '../../components/ui/StatCard';
import { PackageCard } from '../../components/public/PackageCard';
import { BookingModal } from '../../components/public/BookingModal';
import { Modal } from '../../components/ui/Modal';
import { SolarPackage } from '../../types';

export function CompanyDetailsPage() {
  const { id } = useParams();
  const { companies, packages, reviews, addInquiry, currentUser } = useAppStore();

  const company = companies.find((c) => c.id === id);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SolarPackage | null>(null);
  const [consumerName, setConsumerName] = useState(currentUser?.name ?? '');
  const [consumerPhone, setConsumerPhone] = useState(currentUser?.phone ?? '');
  const [city, setCity] = useState(company?.city ?? 'Lahore');
  const [monthlyBill, setMonthlyBill] = useState('30000');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (currentUser) {
      setConsumerName(currentUser.name);
      setConsumerPhone(currentUser.phone);
    }
    if (company?.city) {
      setCity(company.city);
    }
  }, [currentUser, company?.city]);

  if (!company) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#102B50]">Company Not Found</h1>
        <Link to="/companies" className="mt-4 inline-block text-sm font-semibold text-[#0866D9]">
          ← Back to Companies
        </Link>
      </div>
    );
  }

  const companyPackages = packages.filter(
    (p) => p.companyId === company.id && p.approvalStatus === 'approved'
  );
  const companyReviews = reviews.filter((r) => r.companyId === company.id && r.status === 'published');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry({
      consumerName: consumerName.trim() || 'Guest Consumer',
      consumerPhone: consumerPhone.trim() || '+92 300 0000000',
      city,
      companyId: company.id,
      companyName: company.name,
      monthlyBillPkr: Number(monthlyBill) || 25000,
      message: message.trim() || 'Interested in solar consultation.',
    });
    setInquiryOpen(false);
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <Link to="/companies" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0866D9]">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Solar Companies</span>
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <CompanyEmblem
            code={company.brandCode}
            color={company.accentColor}
            verified={company.verificationStatus === 'verified'}
          />
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102B50]">{company.name}</h1>
              <StatusText status={company.verificationStatus} />
            </div>
            <p className="text-sm text-slate-600 mt-1">{company.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#0866D9]" />
                {company.address}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#0866D9]" />
                {company.phone}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#0866D9]" />
                {company.email}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#102B50] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                {company.rating.toFixed(1)} ({company.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setInquiryOpen(true)}
          className="px-6 py-3 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5] whitespace-nowrap self-start lg:self-center"
        >
          Send Inquiry / Request Callback
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#102B50] mb-4">Available Packages ({companyPackages.length})</h2>
        {companyPackages.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-sm text-slate-500">
            No approved solar packages listed yet for this company. Send an inquiry above for a custom quote.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onBook={(chosen) => {
                  setSelectedPkg(chosen);
                  setBookingOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#102B50] mb-4">Customer Reviews ({companyReviews.length})</h2>
        {companyReviews.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-sm text-slate-500">
            No customer reviews recorded yet for this demo company.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {companyReviews.map((rev) => (
              <div key={rev.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#102B50]">
                    {rev.consumerName} · {rev.city}
                  </span>
                  <span className="text-xs font-mono-num text-slate-500">{rev.createdAt}</span>
                </div>
                <p className="text-xs text-[#0866D9] mt-0.5">{rev.packageTitle}</p>
                <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={inquiryOpen} onClose={() => setInquiryOpen(false)} title={`Inquire with ${company.name}`}>
        <form onSubmit={handleInquiry} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={consumerName}
                onChange={(e) => setConsumerName(e.target.value)}
                placeholder="e.g. Hamza Raza"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                required
                value={consumerPhone}
                onChange={(e) => setConsumerPhone(e.target.value)}
                placeholder="+92 300 1234567"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Electricity Bill (PKR)</label>
              <input
                type="number"
                required
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Message</label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about site survey, net metering, or custom inverter options..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setInquiryOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
              Send Inquiry
            </button>
          </div>
        </form>
      </Modal>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialPackage={selectedPkg}
      />
    </div>
  );
}
