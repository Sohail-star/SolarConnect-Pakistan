import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { formatPkr } from '../../utils/solarCalculator';

export function ComparePackagesPage() {
  const { packages, compareIds, toggleComparePackage, clearCompare } = useAppStore();

  const selectedPackages = packages.filter((p) => compareIds.includes(p.id));
  const availableToAdd = packages.filter(
    (p) => p.approvalStatus === 'approved' && !compareIds.includes(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#102B50]">Compare Solar Packages</h1>
          <p className="text-sm text-slate-600 mt-1">
            Compare up to 3 solar systems side by side across panels, inverters, batteries, and price.
          </p>
        </div>
        {selectedPackages.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs font-semibold text-red-600 hover:underline self-start"
          >
            Clear All Comparison Items
          </button>
        )}
      </div>

      {selectedPackages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
          <p className="text-base font-semibold text-[#102B50]">No packages selected for comparison yet.</p>
          <Link
            to="/packages"
            className="inline-block px-5 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold"
          >
            Browse Solar Packages
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="p-4 text-xs font-semibold text-slate-500 w-48">Specification</th>
                {selectedPackages.map((pkg) => (
                  <th key={pkg.id} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#0866D9] font-semibold">
                          {pkg.capacityKw} kW {pkg.systemType}
                        </p>
                        <Link to={`/packages/${pkg.id}`} className="text-base font-bold text-[#102B50] hover:underline">
                          {pkg.title}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleComparePackage(pkg.id)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50"
                        aria-label={`Remove ${pkg.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              <tr>
                <td className="p-4 font-medium text-slate-600">Estimated Price</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 font-bold text-[#102B50] font-mono-num">
                    {formatPkr(pkg.estimatedPricePkr)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Company</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-[#102B50]">
                    {pkg.companyName}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Solar Panels</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700">
                    {pkg.panels}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Inverter</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700">
                    {pkg.inverter}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Battery Storage</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700">
                    {pkg.battery}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Est. Monthly Output</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 font-semibold text-[#16A34A] tabular-nums">
                    ~{pkg.monthlyEstGenerationKwh} kWh / month
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Roof Space Needed</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700 tabular-nums">
                    {pkg.specifications.roofSpaceSqFt} sq. ft.
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Net Metering</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700">
                    {pkg.specifications.netMeteringIncluded ? 'Included' : 'Optional'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Warranty</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-slate-700">
                    {pkg.warrantyYears}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-slate-600">Action</td>
                {selectedPackages.map((pkg) => (
                  <td key={pkg.id} className="p-4">
                    <Link
                      to={`/packages/${pkg.id}`}
                      className="inline-block px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold hover:bg-[#0754B5]"
                    >
                      View &amp; Book
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {compareIds.length < 3 && availableToAdd.length > 0 && (
        <div className="mt-8">
          <h2 className="text-base font-bold text-[#102B50] mb-3">Add Another Package to Compare</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableToAdd.slice(0, 3).map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#102B50] truncate">{pkg.title}</p>
                  <p className="text-xs text-slate-500 font-mono-num">{formatPkr(pkg.estimatedPricePkr)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleComparePackage(pkg.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#0866D9] text-xs font-semibold hover:bg-[#DBEAFE] shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
