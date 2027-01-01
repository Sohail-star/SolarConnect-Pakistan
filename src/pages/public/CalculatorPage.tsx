import React, { useState } from 'react';
import { SolarCalculatorWidget } from '../../components/public/SolarCalculatorWidget';
import { useAppStore } from '../../services/appStore';
import { PackageCard } from '../../components/public/PackageCard';
import { BookingModal } from '../../components/public/BookingModal';
import { SolarPackage } from '../../types';

export function CalculatorPage() {
  const { packages } = useAppStore();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SolarPackage | null>(null);
  const showcasePackages = packages.filter((p) => p.approvalStatus === 'approved').slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold text-[#102B50]">Pakistan Solar Savings Calculator</h1>
        <p className="text-sm text-slate-600 mt-1">
          Enter your monthly electricity bill or kWh units to estimate recommended system capacity and payback period.
        </p>
      </div>

      <SolarCalculatorWidget />

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-[#102B50]">Quick Sizing Guide for Pakistani Homes</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          {[
            { size: '3 kW System', units: '250 – 380 units/mo', load: '5 Marla · 1 Inverter AC, fridge, fans, lights' },
            { size: '5 kW System', units: '450 – 650 units/mo', load: '10 Marla · 2 Inverter ACs, water motor, appliances' },
            { size: '10 kW System', units: '900 – 1,300 units/mo', load: '1 Kanal · 3–4 ACs + full daytime load & net metering' },
            { size: '15 kW System', units: '1,400 – 2,000+ units/mo', load: '2 Kanal villa / office / clinic · 5–6 ACs' },
          ].map((g) => (
            <div key={g.size} className="p-4 rounded-xl bg-[#EFF6FF]/60 border border-slate-200">
              <p className="font-bold text-[#0866D9]">{g.size}</p>
              <p className="text-xs font-mono-num text-[#102B50] mt-1">{g.units}</p>
              <p className="text-xs text-slate-600 mt-1.5">{g.load}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#102B50] mb-4">Recommended Standard Packages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {showcasePackages.map((pkg) => (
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
      </div>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialPackage={selectedPkg}
      />
    </div>
  );
}
