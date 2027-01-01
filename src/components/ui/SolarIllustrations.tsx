import React, { useState } from 'react';
import { ShieldCheck, Sun, Wrench } from 'lucide-react';

export const SOLAR_IMAGE_PATHS = {
  heroVilla: '/src/assets/images/hero_solar_villa_1798811638250.jpg',
  pkg3kw: '/src/assets/images/package_3kw_home_1798811635420.jpg',
  pkg5kw: '/src/assets/images/package_5kw_hybrid_1798811638112.jpg',
  pkg10kw: '/src/assets/images/package_10kw_commercial_1798811638635.jpg',
  pkg15kw: '/src/assets/images/package_15kw_villa_1798811635741.jpg',
  maintenance: '/src/assets/images/solar_maintenance_service_1798811636833.jpg',
};

export function BrandMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <circle cx="19" cy="17" r="8" fill="#FBBF24" />
      <path
        d="M19 4v3M19 27v3M6 17h3M29 17h3M9.8 7.8l2.1 2.1M26.1 24.1l2.1 2.1M28.2 7.8l-2.1 2.1M11.9 24.1l-2.1 2.1"
        stroke="#FBBF24"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M9 28.5L15 19h22l-5.5 14H6.5L9 28.5z" fill="#0866D9" stroke="#102B50" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 19l-4.5 14M23.5 19l-4 14M30.5 19l-3.5 14M11.5 25.5h22M9 30h23" stroke="#EFF6FF" strokeWidth="1.1" strokeOpacity="0.85" />
    </svg>
  );
}

export function SolarHouseIllustration() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full h-full min-h-[320px] lg:min-h-[390px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#102B50] via-[#0B3C7D] to-[#0866D9] border border-slate-200/80 shadow-[0_14px_34px_-12px_rgba(16,43,80,0.28)]">
      {!imgError ? (
        <img
          src={SOLAR_IMAGE_PATHS.heroVilla}
          alt="Modern Pakistani residential villa with rooftop solar panels"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white/80 gap-3">
          <Sun className="w-12 h-12 text-[#FBBF24]" />
          <p className="text-sm font-semibold">Residential Solar Installation Showcase</p>
        </div>
      )}

      {/* Measured contrast scrim for bottom editorial caption */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102B50]/90 via-[#102B50]/45 to-transparent p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3 text-white">
          <div>
            <p className="text-xs font-medium text-[#FBBF24]">Turnkey Home &amp; Commercial Solar</p>
            <p className="text-sm sm:text-base font-bold leading-snug mt-0.5">
              3kW to 15kW Hybrid &amp; Net-Metered Systems Across Pakistan
            </p>
          </div>
          <div className="text-right font-mono-num">
            <p className="text-[11px] text-slate-200">Typical Yield</p>
            <p className="text-sm font-bold text-white">~125 kWh / kW · mo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PackageSolarVisual({
  capacityKw,
  tall = false,
}: {
  capacityKw: number;
  tall?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  const imageSrc =
    capacityKw === 3
      ? SOLAR_IMAGE_PATHS.pkg3kw
      : capacityKw === 5
      ? SOLAR_IMAGE_PATHS.pkg5kw
      : capacityKw === 10
      ? SOLAR_IMAGE_PATHS.pkg10kw
      : SOLAR_IMAGE_PATHS.pkg15kw;

  return (
    <div
      className={`relative w-full ${
        tall ? 'h-64 sm:h-80' : 'h-44'
      } rounded-xl overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-[#BFDBFE] border border-slate-200/80`}
    >
      {!imgError ? (
        <img
          src={imageSrc}
          alt={`${capacityKw}kW solar system installation`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-[#102B50]/70 gap-2">
          <Sun className="w-8 h-8 text-[#0866D9]" />
          <span className="text-xs font-semibold">{capacityKw}kW Solar Array</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/65 via-transparent to-black/20 pointer-events-none" />

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
        <span className="font-mono-num text-base font-extrabold tracking-tight drop-shadow-sm">
          {capacityKw} kW System
        </span>
        <span className="text-[11px] font-medium text-white/90 drop-shadow-sm">
          Tier-1 Solar Setup
        </span>
      </div>
    </div>
  );
}

export function MaintenanceHeroVisual({ className = 'h-56' }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative w-full ${className} rounded-xl overflow-hidden bg-gradient-to-br from-[#102B50] to-[#0866D9] border border-white/15`}
    >
      {!imgError ? (
        <img
          src={SOLAR_IMAGE_PATHS.maintenance}
          alt="Certified solar technician inspecting and cleaning rooftop solar panels"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white/80">
          <Wrench className="w-10 h-10 text-[#FBBF24]" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/85 via-[#102B50]/20 to-transparent" />
      <div className="absolute bottom-3 left-4 right-4 text-white">
        <p className="text-xs font-semibold text-[#FBBF24]">Preventive Solar Care</p>
        <p className="text-sm font-bold">Panel Cleaning, Thermal Checks &amp; Inverter Support</p>
      </div>
    </div>
  );
}

export function CompanyEmblem({
  code,
  color,
  verified,
}: {
  code: string;
  color: string;
  verified?: boolean;
}) {
  return (
    <div
      className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl text-white font-display font-bold text-sm tracking-wide shrink-0 shadow-sm ring-1 ring-black/5"
      style={{ backgroundColor: color }}
    >
      {code}
      {verified && (
        <span
          className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center ring-2 ring-white"
          title="Demo Verified"
        >
          <ShieldCheck className="w-3 h-3" />
        </span>
      )}
    </div>
  );
}
