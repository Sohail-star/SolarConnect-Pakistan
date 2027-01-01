import React, { useEffect, useState } from 'react';
import { Wrench, ShieldCheck, ArrowRight } from 'lucide-react';
import { SERVICES_CATALOG } from '../../data/mockData';
import { useAppStore } from '../../services/appStore';
import { Modal } from '../../components/ui/Modal';
import { MaintenanceHeroVisual } from '../../components/ui/SolarIllustrations';
import { MaintenanceRequest } from '../../types';

export function ServicesPage() {
  const { companies, currentUser, addMaintenanceRequest, language } = useAppStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [serviceType, setServiceType] =
    useState<MaintenanceRequest['serviceType']>('Panel Cleaning');
  const [companyId, setCompanyId] = useState(companies[0]?.id ?? 'comp-1');
  const [capacityKw, setCapacityKw] = useState('5');
  const [preferredDate, setPreferredDate] = useState('2026-05-12');
  const [city, setCity] = useState(currentUser?.city ?? 'Lahore');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (currentUser?.city) setCity(currentUser.city);
  }, [currentUser?.city]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const company = companies.find((c) => c.id === companyId) ?? companies[0];
    addMaintenanceRequest({
      consumerId: currentUser?.id ?? 'usr-con-1',
      consumerName: currentUser?.name ?? 'Demo Consumer',
      city,
      companyId: company.id,
      companyName: company.name,
      serviceType,
      systemCapacityKw: Number(capacityKw) || 5,
      description: description.trim() || `Requested ${serviceType} visit.`,
      preferredDate,
    });
    setModalOpen(false);
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_-6px_rgba(16,43,80,0.06)] p-6 md:p-8">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-bold text-[#0866D9]">Lifecycle Care Across Pakistan</p>
          <h1 className="text-3xl font-extrabold text-[#102B50] tracking-tight">
            Solar Installation &amp; Maintenance Services
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            From system purchase and DISCO net-metering installation to de-ionized panel cleaning, inverter diagnostics, battery inspection, and 25-year warranty tracking.
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] whitespace-nowrap"
          >
            <Wrench className="w-4 h-4" />
            <span>Book Maintenance Service</span>
          </button>
        </div>
        <div className="lg:col-span-6">
          <MaintenanceHeroVisual className="h-60 sm:h-64" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_CATALOG.map((srv, idx) => (
          <div key={srv.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono-num font-bold text-[#0866D9]">0{idx + 1}</span>
                <span>{srv.turnaround}</span>
              </div>
              <h2 className="mt-2 text-lg font-bold text-[#102B50]">
                {language === 'ur' ? srv.titleUr : srv.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{srv.summary}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#102B50] font-mono-num">{srv.priceRange}</span>
              <button
                type="button"
                onClick={() => {
                  if (srv.title.includes('Cleaning')) setServiceType('Panel Cleaning');
                  else if (srv.title.includes('Inverter')) setServiceType('Inverter Repair');
                  else if (srv.title.includes('Battery')) setServiceType('Battery Inspection');
                  else setServiceType('Annual Maintenance');
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0866D9] hover:underline"
              >
                <span>Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#EFF6FF] rounded-2xl border border-[#0866D9]/20 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#0866D9] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#102B50]">Centralized Digital Warranty Management</h3>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Every installation booked through SolarConnect logs panel serial numbers, inverter warranty expiry, and maintenance visit dates inside your Consumer Dashboard.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5] whitespace-nowrap"
        >
          Schedule Inspection
        </button>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Book Solar Maintenance / Repair">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Service Type</label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as MaintenanceRequest['serviceType'])}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            >
              <option value="Panel Cleaning">Panel Cleaning</option>
              <option value="Inverter Repair">Inverter Repair</option>
              <option value="Battery Inspection">Battery Inspection</option>
              <option value="Wiring & Earthing Check">Wiring &amp; Earthing Check</option>
              <option value="Annual Maintenance">Annual Maintenance</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Service Company</label>
            <select
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.city})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">System kW</label>
              <input
                type="number"
                min={1}
                max={100}
                value={capacityKw}
                onChange={(e) => setCapacityKw(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Preferred Date</label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Issue / Request Details</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe inverter error code, dust buildup, or battery concern..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm"
            >
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
