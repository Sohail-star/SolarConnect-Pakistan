import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Scale } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { PackageCard } from '../../components/public/PackageCard';
import { BookingModal } from '../../components/public/BookingModal';
import { SolarPackage } from '../../types';

export function PackagesPage() {
  const { packages, compareIds } = useAppStore();
  const [searchParams] = useSearchParams();
  const initialCap = searchParams.get('capacity');

  const [query, setQuery] = useState('');
  const [capacityFilter, setCapacityFilter] = useState<string>(initialCap || 'all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SolarPackage | null>(null);

  useEffect(() => {
    if (initialCap) setCapacityFilter(initialCap);
  }, [initialCap]);

  const filtered = useMemo(() => {
    return packages
      .filter((p) => p.approvalStatus === 'approved')
      .filter((p) => (capacityFilter === 'all' ? true : p.capacityKw === Number(capacityFilter)))
      .filter((p) => (typeFilter === 'all' ? true : p.systemType === typeFilter))
      .filter((p) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.panels.toLowerCase().includes(q) ||
          p.inverter.toLowerCase().includes(q) ||
          p.companyName.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.estimatedPricePkr - b.estimatedPricePkr
          : b.estimatedPricePkr - a.estimatedPricePkr
      );
  }, [packages, capacityFilter, typeFilter, query, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#102B50]">Solar Packages in Pakistan</h1>
          <p className="text-sm text-slate-600 mt-1">
            Compare 3kW, 5kW, 10kW, and 15kW demo turnkey solar packages from listed companies.
          </p>
        </div>
        <Link
          to="/compare"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EFF6FF] border border-[#0866D9]/25 text-sm font-semibold text-[#0866D9] hover:bg-[#DBEAFE] whitespace-nowrap self-start"
        >
          <Scale className="w-4 h-4" />
          <span>Compare Selected ({compareIds.length})</span>
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-7 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search panel brand, inverter, or company..."
            className="w-full ps-9 pe-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#0866D9]"
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-1 bg-slate-100 p-1 rounded-lg overflow-x-auto">
          {['all', '3', '5', '10', '15'].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() => setCapacityFilter(cap)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                capacityFilter === cap
                  ? 'bg-white text-[#102B50] shadow-sm'
                  : 'text-slate-600 hover:text-[#102B50]'
              }`}
            >
              {cap === 'all' ? 'All kW' : `${cap}kW`}
            </button>
          ))}
        </div>

        <div className="md:col-span-3 flex gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#102B50]"
            aria-label="Filter by system type"
          >
            <option value="all">All Types</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-Grid">On-Grid</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-[#102B50]"
            aria-label="Sort by price"
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-base font-semibold text-[#102B50]">No solar packages match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCapacityFilter('all');
              setTypeFilter('all');
            }}
            className="mt-3 px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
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
      )}

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialPackage={selectedPkg}
      />
    </div>
  );
}
