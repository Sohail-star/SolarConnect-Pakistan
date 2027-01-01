import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Search, Star } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { CompanyEmblem } from '../../components/ui/SolarIllustrations';
import { StatusText } from '../../components/ui/StatCard';

export function CompaniesPage() {
  const { companies, packages } = useAppStore();
  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const cities = useMemo(
    () => Array.from(new Set(companies.map((c) => c.city))),
    [companies]
  );

  const filtered = useMemo(() => {
    return companies
      .filter((c) => (cityFilter === 'all' ? true : c.city === cityFilter))
      .filter((c) => (verifiedOnly ? c.verificationStatus === 'verified' : true))
      .filter((c) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.serviceAreas.some((a) => a.toLowerCase().includes(q))
        );
      });
  }, [companies, cityFilter, verifiedOnly, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#102B50]">Solar Companies Directory</h1>
        <p className="text-sm text-slate-600 mt-1">
          Sample Pakistani solar EPC &amp; maintenance providers with demo verification records.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-7 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company name or service city..."
            className="w-full ps-9 pe-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#0866D9]"
          />
        </div>

        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm text-[#102B50]"
        >
          <option value="all">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#102B50] cursor-pointer">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded text-[#0866D9]"
          />
          <span>Verified (Demo) Only</span>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-base font-semibold text-[#102B50]">No solar companies match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCityFilter('all');
              setVerifiedOnly(false);
            }}
            className="mt-3 px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((company) => {
          const companyPkgs = packages.filter(
            (p) => p.companyId === company.id && p.approvalStatus === 'approved'
          );
          return (
            <div key={company.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <CompanyEmblem
                      code={company.brandCode}
                      color={company.accentColor}
                      verified={company.verificationStatus === 'verified'}
                    />
                    <div>
                      <h2 className="text-lg font-bold text-[#102B50]">{company.name}</h2>
                      <p className="text-xs text-slate-500 mt-0.5">{company.tagline}</p>
                    </div>
                  </div>
                  <StatusText status={company.verificationStatus} />
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">{company.description}</p>

                <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-600 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0866D9] shrink-0" />
                    <span className="truncate">{company.serviceAreas.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#0866D9] shrink-0" />
                    <span className="tabular-nums">{company.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24] shrink-0" />
                    <span className="tabular-nums font-semibold text-[#102B50]">
                      {company.rating.toFixed(1)} ({company.reviewCount} reviews)
                    </span>
                  </div>
                  <div className="tabular-nums">
                    <span className="font-semibold text-[#102B50]">{companyPkgs.length}</span> active packages
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-mono-num">{company.pecLicenseNo}</span>
                <Link
                  to={`/companies/${company.id}`}
                  className="px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold hover:bg-[#0754B5] transition-colors whitespace-nowrap"
                >
                  View Company
                </Link>
              </div>
            </div>
          );
        })}
        </div>
      )}
    </div>
  );
}
