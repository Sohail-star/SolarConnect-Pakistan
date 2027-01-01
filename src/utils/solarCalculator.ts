import { SolarCalculationResult } from '../types';

export function formatPkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function formatCompactPkr(amount: number): string {
  if (amount >= 1000000) {
    return `PKR ${(amount / 1000000).toFixed(2)}M`;
  }
  if (amount >= 1000) {
    return `PKR ${(amount / 1000).toFixed(0)}k`;
  }
  return `PKR ${amount}`;
}

/**
 * Estimates solar system size, cost, savings, and payback for Pakistani residential/commercial tariffs.
 * Clearly labeled in UI as an approximate estimate only (actual output depends on irradiance, shading, and DISCO slab rates).
 */
export function calculateSolarEstimate(params: {
  monthlyBillPkr?: number;
  monthlyUnits?: number;
  tariffPkrPerUnit?: number;
}): SolarCalculationResult {
  const defaultTariff = params.tariffPkrPerUnit && params.tariffPkrPerUnit > 0 ? params.tariffPkrPerUnit : 48;

  let units = params.monthlyUnits && params.monthlyUnits > 0 ? params.monthlyUnits : 0;
  let bill = params.monthlyBillPkr && params.monthlyBillPkr > 0 ? params.monthlyBillPkr : 0;

  if (units === 0 && bill > 0) {
    // Approximate effective tariff across Pakistani electricity slabs + taxes
    const inferredTariff = params.tariffPkrPerUnit && params.tariffPkrPerUnit > 0
      ? params.tariffPkrPerUnit
      : bill > 45000
      ? 58
      : bill > 20000
      ? 52
      : 42;
    units = Math.round(bill / inferredTariff);
  } else if (bill === 0 && units > 0) {
    bill = Math.round(units * defaultTariff);
  } else if (bill === 0 && units === 0) {
    bill = 22000;
    units = 450;
  }

  // Average Pakistan solar yield: ~125 kWh per kW per month
  const exactKw = Math.max(1.5, Number((units / 125).toFixed(1)));

  let recommendedCapacityKw: 3 | 5 | 10 | 15 = 3;
  let estimatedCostPkr = 585000;

  if (exactKw <= 3.4) {
    recommendedCapacityKw = 3;
    estimatedCostPkr = 585000;
  } else if (exactKw <= 6.2) {
    recommendedCapacityKw = 5;
    estimatedCostPkr = 860000;
  } else if (exactKw <= 11.5) {
    recommendedCapacityKw = 10;
    estimatedCostPkr = 1520000;
  } else {
    recommendedCapacityKw = 15;
    estimatedCostPkr = 2190000;
  }

  const effectiveTariff = units > 0 ? Math.max(28, Math.round(bill / units)) : defaultTariff;
  const monthlyGenerationKwh = recommendedCapacityKw * 125;
  const offsetUnits = Math.min(units * 0.92, monthlyGenerationKwh);
  const estimatedMonthlySavingsPkr = Math.round(offsetUnits * effectiveTariff);

  const annualSavings = Math.max(1, estimatedMonthlySavingsPkr * 12);
  const rawYears = estimatedCostPkr / annualSavings;
  const paybackYearsMin = Math.max(2.5, Number((rawYears * 0.9).toFixed(1)));
  const paybackYearsMax = Math.max(paybackYearsMin + 0.8, Number((rawYears * 1.1).toFixed(1)));

  return {
    monthlyBillPkr: Math.round(bill),
    monthlyUnits: Math.round(units),
    tariffUsed: effectiveTariff,
    recommendedCapacityKw,
    exactRequiredKw: exactKw,
    estimatedCostPkr,
    estimatedMonthlySavingsPkr,
    estimatedAnnualGenerationKwh: monthlyGenerationKwh * 12,
    paybackYearsMin,
    paybackYearsMax,
  };
}
