import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Check } from 'lucide-react';
import { SolarPackage } from '../../types';
import { formatPkr } from '../../utils/solarCalculator';
import { useAppStore } from '../../services/appStore';
import { PackageSolarVisual } from '../ui/SolarIllustrations';

export function PackageCard({
  pkg,
  onBook,
}: {
  pkg: SolarPackage;
  onBook?: (pkg: SolarPackage) => void;
}) {
  const { compareIds, toggleComparePackage, t } = useAppStore();
  const isCompared = compareIds.includes(pkg.id);

  return (
    <div className="group w-full min-w-0 bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(16,43,80,0.06)] hover:shadow-[0_12px_28px_-10px_rgba(8,102,217,0.18)] hover:border-[#0866D9]/45 transition-all duration-200 p-4 flex flex-col justify-between">
      <div className="min-w-0">
        <PackageSolarVisual capacityKw={pkg.capacityKw} />

        <div className="mt-4 px-1 min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
            <span className="font-semibold text-[#0866D9] shrink-0">{pkg.systemType}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{pkg.companyName}</span>
          </div>

          <h3 className="mt-1 text-lg font-bold text-[#102B50] leading-snug group-hover:text-[#0866D9] transition-colors truncate">
            {pkg.title}
          </h3>

          <div className="mt-3 space-y-1.5 text-xs text-slate-600">
            <p className="truncate">
              <span className="font-semibold text-[#102B50]">Panels:</span> {pkg.panels}
            </p>
            <p className="truncate">
              <span className="font-semibold text-[#102B50]">Inverter:</span> {pkg.inverter}
            </p>
            <p className="truncate">
              <span className="font-semibold text-[#102B50]">Battery:</span> {pkg.battery}
            </p>
            <p className="truncate">
              <span className="font-semibold text-[#102B50]">Ideal for:</span> {pkg.specifications.idealFor}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 px-1 border-t border-slate-100 min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 mb-3.5">
          <div className="min-w-0">
            <p className="text-[11px] text-slate-500">Estimated Package Price</p>
            <p className="text-xl font-extrabold text-[#102B50] font-mono-num">
              {formatPkr(pkg.estimatedPricePkr)}
            </p>
          </div>
          <span className="text-xs font-semibold text-[#16A34A] tabular-nums whitespace-nowrap">
            ~{pkg.monthlyEstGenerationKwh} kWh/mo
          </span>
        </div>

        <div className="space-y-2">
          <Link
            to={`/packages/${pkg.id}`}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0866D9] text-white text-xs font-semibold hover:bg-[#0754B5] transition-colors whitespace-nowrap"
          >
            <span className="truncate">{t('viewDetails')}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>

          <div className={`grid gap-2 ${onBook ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <button
              type="button"
              onClick={() => toggleComparePackage(pkg.id)}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap min-w-0 ${
                isCompared
                  ? 'bg-[#EFF6FF] border-[#0866D9] text-[#0866D9]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
            >
              {isCompared ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Scale className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">{isCompared ? t('addedToCompare') : t('compare')}</span>
            </button>

            {onBook && (
              <button
                type="button"
                onClick={() => onBook(pkg)}
                className="w-full inline-flex items-center justify-center px-2.5 py-2.5 rounded-xl bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D] transition-colors whitespace-nowrap"
              >
                <span>Book</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
