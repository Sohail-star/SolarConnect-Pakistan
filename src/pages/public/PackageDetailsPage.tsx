import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Scale, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { formatPkr } from '../../utils/solarCalculator';
import { PackageSolarVisual } from '../../components/ui/SolarIllustrations';
import { BookingModal } from '../../components/public/BookingModal';
import { Modal } from '../../components/ui/Modal';

export function PackageDetailsPage() {
  const { id } = useParams();
  const { packages, companies, compareIds, toggleComparePackage, addQuotationRequest, currentUser } =
    useAppStore();

  const pkg = packages.find((p) => p.id === id);
  const company = companies.find((c) => c.id === pkg?.companyId);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [monthlyBill, setMonthlyBill] = useState('32000');
  const [roofType, setRoofType] = useState('Flat Concrete (RCC)');
  const [city, setCity] = useState(currentUser?.city || 'Lahore');

  useEffect(() => {
    if (currentUser?.city) setCity(currentUser.city);
  }, [currentUser?.city]);

  if (!pkg) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#102B50]">Solar Package Not Found</h1>
        <Link to="/packages" className="mt-4 inline-block text-sm font-semibold text-[#0866D9] hover:underline">
          ← Back to all packages
        </Link>
      </div>
    );
  }

  const isCompared = compareIds.includes(pkg.id);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addQuotationRequest({
      consumerId: currentUser?.id ?? 'usr-con-1',
      consumerName: currentUser?.name ?? 'Guest Consumer',
      city,
      companyId: pkg.companyId,
      companyName: pkg.companyName,
      capacityKw: pkg.capacityKw,
      systemType: pkg.systemType,
      monthlyBillPkr: Number(monthlyBill) || 25000,
      roofType,
    });
    setQuoteOpen(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/packages" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0866D9] mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Solar Packages</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_-6px_rgba(16,43,80,0.06)] p-6">
            <PackageSolarVisual capacityKw={pkg.capacityKw} tall />
            <div className="mt-5">
              <p className="text-xs font-medium text-slate-500">
                {pkg.capacityKw} kW {pkg.systemType} System · {pkg.companyName}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#102B50]">{pkg.title}</h1>
              <p className="mt-2 text-sm text-slate-600">{pkg.specifications.idealFor}</p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100 text-sm">
              <div>
                <p className="text-xs text-slate-500">Solar Panels</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.panels}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Inverter</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.inverter}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Battery Storage</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.battery}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Warranty Coverage</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.warrantyYears}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Mounting Structure</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.specifications.structureType}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Required Roof Area</p>
                <p className="font-semibold text-[#102B50] mt-0.5 tabular-nums">
                  ~{pkg.specifications.roofSpaceSqFt} sq. ft.
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Installation Timeline</p>
                <p className="font-semibold text-[#102B50] mt-0.5">{pkg.specifications.installationDays}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Net Metering Support</p>
                <p className="font-semibold text-[#16A34A] mt-0.5">
                  {pkg.specifications.netMeteringIncluded ? 'Included in Package' : 'Optional Add-on'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <p className="text-xs text-slate-500">Estimated Turnkey Cost (Demo)</p>
            <p className="mt-1 text-3xl font-extrabold text-[#102B50] font-mono-num">
              {formatPkr(pkg.estimatedPricePkr)}
            </p>
            <p className="mt-1 text-xs text-[#16A34A] font-medium tabular-nums">
              Est. Monthly Generation: ~{pkg.monthlyEstGenerationKwh} Units (kWh)
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Includes AC/DC breakers, SPD &amp; copper earthing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Wi-Fi smart monitoring app configuration</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Portal warranty &amp; scheduled maintenance tracking</span>
              </li>
            </ul>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
              >
                Book Installation Now
              </button>
              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="w-full py-3 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5] transition-colors"
              >
                Request Custom Quotation
              </button>
              <button
                type="button"
                onClick={() => toggleComparePackage(pkg.id)}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#102B50] hover:bg-slate-50 inline-flex items-center justify-center gap-2"
              >
                <Scale className="w-4 h-4" />
                <span>{isCompared ? 'Added to Compare (Click to Remove)' : 'Add to Compare'}</span>
              </button>
            </div>
          </div>

          {company && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#102B50]">Installer Company</h3>
                {company.verificationStatus === 'verified' && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified (Demo)
                  </span>
                )}
              </div>
              <p className="mt-2 text-base font-bold text-[#102B50]">{company.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {company.city} · {company.pecLicenseNo}
              </p>
              <Link
                to={`/companies/${company.id}`}
                className="mt-3 inline-block text-xs font-semibold text-[#0866D9] hover:underline"
              >
                View Company Profile &amp; Reviews →
              </Link>
            </div>
          )}
        </div>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} initialPackage={pkg} />

      <Modal open={quoteOpen} onClose={() => setQuoteOpen(false)} title="Request Custom Quotation" subtitle={pkg.title}>
        <form onSubmit={handleQuoteSubmit} className="space-y-4">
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
            <label className="block text-xs font-medium text-slate-600 mb-1">Average Monthly Bill (PKR)</label>
            <input
              type="number"
              required
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Roof Type</label>
            <select
              value={roofType}
              onChange={(e) => setRoofType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            >
              <option>Flat Concrete (RCC)</option>
              <option>Elevated Steel Pergola</option>
              <option>Tilted / Shed Roof</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setQuoteOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold"
            >
              Send Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
