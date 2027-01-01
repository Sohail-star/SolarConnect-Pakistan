import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { useAppStore } from '../../services/appStore';
import { SolarPackage } from '../../types';
import { formatPkr } from '../../utils/solarCalculator';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  initialPackage?: SolarPackage | null;
}

export function BookingModal({ open, onClose, initialPackage }: BookingModalProps) {
  const { packages, currentUser, addBooking } = useAppStore();
  const approvedPackages = packages.filter((p) => p.approvalStatus === 'approved');

  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    initialPackage?.id ?? approvedPackages[0]?.id ?? ''
  );
  const [name, setName] = useState(currentUser?.name ?? 'Hamza Raza');
  const [phone, setPhone] = useState(currentUser?.phone ?? '+92 301 7762341');
  const [city, setCity] = useState(currentUser?.city ?? 'Lahore');
  const [address, setAddress] = useState(currentUser?.address ?? 'House 42-B, Gulberg III, Lahore');
  const [preferredDate, setPreferredDate] = useState('2026-05-15');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPackage) {
      setSelectedPkgId(initialPackage.id);
    } else if (!selectedPkgId && approvedPackages[0]) {
      setSelectedPkgId(approvedPackages[0].id);
    }
    if (currentUser) {
      setName(currentUser.name);
      setPhone(currentUser.phone);
      setCity(currentUser.city);
      if (currentUser.address) setAddress(currentUser.address);
    }
    setSubmitted(false);
  }, [initialPackage, open, currentUser]);

  const chosenPkg = approvedPackages.find((p) => p.id === selectedPkgId) ?? approvedPackages[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosenPkg) return;
    addBooking({
      consumerId: currentUser?.id ?? 'usr-con-1',
      consumerName: name.trim(),
      consumerPhone: phone.trim(),
      city,
      address: address.trim(),
      packageId: chosenPkg.id,
      packageTitle: chosenPkg.title,
      capacityKw: chosenPkg.capacityKw,
      companyId: chosenPkg.companyId,
      companyName: chosenPkg.companyName,
      preferredDate,
      estimatedPricePkr: chosenPkg.estimatedPricePkr,
      notes: notes.trim() || 'Requested standard site survey & installation.',
    });
    setSubmitted(true);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Book Solar Installation"
      subtitle="Submit a demo installation booking to schedule a site survey."
    >
      {submitted ? (
        <div className="py-4 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#16A34A]/10 text-[#16A34A] mx-auto flex items-center justify-center font-bold text-xl">
            ✓
          </div>
          <div>
            <h4 className="text-lg font-bold text-[#102B50]">Installation Request Submitted</h4>
            <p className="text-sm text-slate-600 mt-1">
              Your demo booking for <strong>{chosenPkg?.title}</strong> with{' '}
              <strong>{chosenPkg?.companyName}</strong> is now visible in the Consumer and Installer portals.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5]"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Select Solar Package</label>
            <select
              value={selectedPkgId}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm text-[#102B50]"
            >
              {approvedPackages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.title} ({pkg.capacityKw}kW) — {formatPkr(pkg.estimatedPricePkr)} · {pkg.companyName}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Mobile / WhatsApp</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              >
                {['Lahore', 'Islamabad', 'Rawalpindi', 'Karachi', 'Faisalabad', 'Multan', 'Peshawar'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Preferred Survey Date</label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Installation Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Roof / Load Notes (Optional)</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 10 Marla concrete roof, 2 inverter ACs..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D]"
            >
              Confirm Demo Booking
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
