import React, { useEffect, useState } from 'react';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../services/appStore';
import { calculateSolarEstimate, formatPkr } from '../../utils/solarCalculator';

const PRESET_BILLS = [
  { label: 'PKR 15,000', bill: 15000, units: 320 },
  { label: 'PKR 28,000', bill: 28000, units: 520 },
  { label: 'PKR 55,000', bill: 55000, units: 980 },
  { label: 'PKR 95,000', bill: 95000, units: 1650 },
];

export function SolarCalculatorWidget({ compact = false }: { compact?: boolean }) {
  const { t, settings } = useAppStore();
  const [monthlyBill, setMonthlyBill] = useState<string>('28000');
  const [monthlyUnits, setMonthlyUnits] = useState<string>('520');
  const [tariff, setTariff] = useState<string>(String(settings.defaultTariffPkrPerUnit));
  const [result, setResult] = useState(() =>
    calculateSolarEstimate({ monthlyBillPkr: 28000, monthlyUnits: 520, tariffPkrPerUnit: settings.defaultTariffPkrPerUnit })
  );

  useEffect(() => {
    setTariff(String(settings.defaultTariffPkrPerUnit));
  }, [settings.defaultTariffPkrPerUnit]);

  const runCalculation = (billVal: number, unitsVal: number, tariffVal?: number) => {
    setResult(
      calculateSolarEstimate({
        monthlyBillPkr: billVal,
        monthlyUnits: unitsVal,
        tariffPkrPerUnit: tariffVal,
      })
    );
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    runCalculation(Number(monthlyBill) || 0, Number(monthlyUnits) || 0, Number(tariff) || undefined);
  };

  const applyPreset = (bill: number, units: number) => {
    setMonthlyBill(String(bill));
    setMonthlyUnits(String(units));
    runCalculation(bill, units, Number(tariff) || undefined);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_6px_24px_-8px_rgba(16,43,80,0.08)] p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-[#0866D9] font-semibold text-sm mb-1">
            <Calculator className="w-4 h-4" />
            <span>{t('calcTitle')}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-[#102B50] tracking-tight">{t('calcSubtitle')}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-500 mr-1">Sample bills:</span>
          {PRESET_BILLS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset.bill, preset.units)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                Number(monthlyBill) === preset.bill
                  ? 'bg-[#0866D9] border-[#0866D9] text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0866D9]/40'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <form onSubmit={handleCalculate} className="lg:col-span-6 space-y-4 flex flex-col justify-center">
          <div>
            <label htmlFor="calc-bill" className="block text-xs font-semibold text-slate-600 mb-1.5">
              {t('monthlyBillLabel')}
            </label>
            <input
              id="calc-bill"
              type="number"
              min={0}
              step={500}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(e.target.value)}
              placeholder="e.g. 28000"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#102B50] font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0866D9]/25 focus:border-[#0866D9]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calc-units" className="block text-xs font-semibold text-slate-600 mb-1.5">
                {t('monthlyUnitsLabel')}
              </label>
              <input
                id="calc-units"
                type="number"
                min={0}
                step={10}
                value={monthlyUnits}
                onChange={(e) => setMonthlyUnits(e.target.value)}
                placeholder="e.g. 520"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#102B50] font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0866D9]/25 focus:border-[#0866D9]"
              />
            </div>
            <div>
              <label htmlFor="calc-tariff" className="block text-xs font-semibold text-slate-600 mb-1.5">
                {t('tariffLabel')}
              </label>
              <input
                id="calc-tariff"
                type="number"
                min={0}
                step={1}
                value={tariff}
                onChange={(e) => setTariff(e.target.value)}
                placeholder="48"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-[#102B50] font-mono-num focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0866D9]/25 focus:border-[#0866D9]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5] transition-colors whitespace-nowrap shadow-sm"
          >
            <span>{t('calculateBtn')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="lg:col-span-6 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]/60 rounded-2xl p-5 md:p-6 flex flex-col justify-between border border-[#0866D9]/15">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-white rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs text-slate-500">{t('recCapacity')}</p>
              <p className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0866D9] font-mono-num">
                {result.recommendedCapacityKw} kW
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                Est. load ~{result.exactRequiredKw} kW
              </p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs text-slate-500">{t('estCost')}</p>
              <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#102B50] font-mono-num">
                {formatPkr(result.estimatedCostPkr)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Turnkey estimate</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs text-slate-500">{t('estSavings')}</p>
              <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#16A34A] font-mono-num">
                {formatPkr(result.estimatedMonthlySavingsPkr)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                ~{result.estimatedAnnualGenerationKwh.toLocaleString()} kWh / yr est.
              </p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200/80">
              <p className="text-xs text-slate-500">{t('paybackPeriod')}</p>
              <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#102B50] font-mono-num">
                {result.paybackYearsMin}–{result.paybackYearsMax} Yrs
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Approx. ROI window</p>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#0866D9]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[11px] text-slate-600 flex items-start gap-1.5 leading-snug">
              <Info className="w-3.5 h-3.5 text-[#0866D9] shrink-0 mt-0.5" />
              <span>{t('calcDisclaimer')}</span>
            </p>
            {compact && (
              <Link
                to={`/packages?capacity=${result.recommendedCapacityKw}`}
                className="text-xs font-semibold text-[#0866D9] hover:underline whitespace-nowrap shrink-0"
              >
                See {result.recommendedCapacityKw}kW Packages →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
