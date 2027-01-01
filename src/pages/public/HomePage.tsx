import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Scale,
  ShieldCheck,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import {
  SolarHouseIllustration,
  CompanyEmblem,
  MaintenanceHeroVisual,
} from '../../components/ui/SolarIllustrations';
import { SolarCalculatorWidget } from '../../components/public/SolarCalculatorWidget';
import { PackageCard } from '../../components/public/PackageCard';
import { BookingModal } from '../../components/public/BookingModal';
import { FAQ_ITEMS, SERVICES_CATALOG } from '../../data/mockData';
import { SolarPackage } from '../../types';

export function HomePage() {
  const { t, language, packages, companies, reviews } = useAppStore();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SolarPackage | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  const popularPackages = packages.filter((p) => p.approvalStatus === 'approved').slice(0, 4);
  const featuredCompanies = companies.slice(0, 4);
  const publishedReviews = reviews.filter((r) => r.status === 'published').slice(0, 3);

  const handleBookPackage = (pkg: SolarPackage) => {
    setSelectedPkg(pkg);
    setBookingOpen(true);
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold text-[#0866D9] tracking-wide mb-2.5">
                {t('brandName')} · {t('tagline')}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-[#102B50] leading-[1.12] tracking-tight text-balance">
                {t('heroTitle')}
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                {t('heroSubtitle')}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 max-w-lg">
                {[t('heroBullet1'), t('heroBullet2'), t('heroBullet3'), t('heroBullet4')].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-semibold text-[#102B50]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>{t('explorePackagesCta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPkg(null);
                    setBookingOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-[#102B50] text-sm font-semibold hover:border-[#0866D9] hover:text-[#0866D9] shadow-sm transition-colors whitespace-nowrap"
                >
                  <CalendarCheck2 className="w-4 h-4" />
                  <span>{t('bookInstallationCta')}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SolarHouseIllustration />
            </div>
          </div>

          {/* 5-Column Feature Navigation Strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {[
              {
                to: '/calculator',
                icon: <Calculator className="w-5 h-5 text-[#0866D9]" />,
                title: 'Solar Calculator',
                sub: 'Estimate kW & payback',
              },
              {
                to: '/compare',
                icon: <Scale className="w-5 h-5 text-[#0866D9]" />,
                title: 'Compare Systems',
                sub: 'Side-by-side specs',
              },
              {
                to: '/packages',
                icon: <CalendarCheck2 className="w-5 h-5 text-[#0866D9]" />,
                title: 'Installation Booking',
                sub: 'Schedule site survey',
              },
              {
                to: '/services',
                icon: <Wrench className="w-5 h-5 text-[#0866D9]" />,
                title: 'Maintenance & Repair',
                sub: 'Cleaning & diagnostics',
              },
              {
                to: '/login',
                icon: <ShieldCheck className="w-5 h-5 text-[#0866D9]" />,
                title: 'Warranty Support',
                sub: 'Portal tracking & claims',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-[0_2px_10px_-4px_rgba(16,43,80,0.06)] hover:border-[#0866D9]/50 hover:-translate-y-0.5 transition-all flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#102B50] truncate">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Solar Calculator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SolarCalculatorWidget compact />
      </section>

      {/* Popular Solar Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B50] tracking-tight">
              {t('popularPackagesTitle')}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Turnkey 3kW, 5kW, 10kW, and 15kW solar systems with demo PKR pricing.
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:underline whitespace-nowrap"
          >
            <span>{t('viewAllPackages')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {popularPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onBook={handleBookPackage} />
          ))}
        </div>
      </section>

      {/* Our Services + Why Choose SolarConnect */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_-6px_rgba(16,43,80,0.06)] p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#102B50] tracking-tight">
                  {t('ourServicesTitle')}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete lifecycle support from survey to 25-year care
                </p>
              </div>
              <Link
                to="/services"
                className="text-xs font-semibold text-[#0866D9] hover:underline whitespace-nowrap"
              >
                {t('viewAllServices')} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES_CATALOG.slice(0, 6).map((srv, idx) => (
                <Link
                  key={srv.id}
                  to="/services"
                  className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/40 hover:bg-[#EFF6FF]/60 hover:border-[#0866D9]/45 transition-colors"
                >
                  <p className="text-xs font-mono-num text-[#0866D9] font-bold">0{idx + 1}</p>
                  <h3 className="mt-1 text-sm font-bold text-[#102B50]">
                    {language === 'ur' ? srv.titleUr : srv.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">{srv.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#102B50] text-white rounded-2xl p-6 md:p-7 flex flex-col justify-between shadow-[0_14px_34px_-12px_rgba(16,43,80,0.35)]">
            <div className="space-y-5">
              <MaintenanceHeroVisual className="h-48" />
              <div>
                <div className="inline-flex items-center gap-2 text-[#FBBF24] text-xs font-semibold mb-1.5">
                  <Zap className="w-4 h-4" />
                  <span>Built for Pakistan&apos;s Grid &amp; Weather</span>
                </div>
                <h2 className="text-2xl font-extrabold leading-snug">{t('whyChooseTitle')}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                  {[
                    'Demo-verified PEC & AEDB registered solar companies',
                    'Side-by-side 3kW to 15kW hardware & warranty comparison',
                    'Digital booking tracking from site survey to green meter',
                    'Scheduled panel cleaning, inverter diagnostics & warranty logs',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FBBF24] text-[#102B50] text-sm font-bold hover:bg-amber-300 transition-colors"
              >
                <span>Explore 4 Demo Portals</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/about" className="text-xs text-slate-300 hover:text-white underline">
                Learn more about us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Solar Companies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B50] tracking-tight">
              {t('trustedCompaniesTitle')}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Sample regional installers serving Lahore, Islamabad, Rawalpindi, Karachi, and Faisalabad.
            </p>
          </div>
          <Link to="/companies" className="text-sm font-semibold text-[#0866D9] hover:underline whitespace-nowrap">
            {t('viewAllCompanies')} →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(16,43,80,0.06)] hover:border-[#0866D9]/45 transition-colors p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <CompanyEmblem
                    code={company.brandCode}
                    color={company.accentColor}
                    verified={company.verificationStatus === 'verified'}
                  />
                  <div className="text-right">
                    <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#102B50] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                      <span>{company.rating.toFixed(1)}</span>
                      <span className="text-slate-400">({company.reviewCount})</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {company.verificationStatus === 'verified' ? 'Verified (Demo)' : 'Verification Pending'}
                    </p>
                  </div>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#102B50]">{company.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {company.city} · {company.completedInstallations}+ installs (demo)
                </p>
                <p className="mt-2.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">{company.tagline}</p>
              </div>

              <Link
                to={`/companies/${company.id}`}
                className="mt-4 inline-flex items-center justify-center w-full py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#102B50] hover:bg-[#EFF6FF] hover:border-[#0866D9] hover:text-[#0866D9] transition-colors"
              >
                View Company Profile
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B50] tracking-tight">
            {t('reviewsTitle')}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Demo homeowner feedback linked to listed packages and installers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publishedReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(16,43,80,0.06)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#FBBF24] mb-3">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#FBBF24]" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">“{rev.comment}”</p>
              </div>
              <div className="mt-4 pt-3.5 border-t border-slate-100 text-xs text-slate-500">
                <p className="font-bold text-[#102B50]">
                  {rev.consumerName} · {rev.city}
                </p>
                <p className="mt-0.5">
                  {rev.packageTitle} · {rev.companyName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B50] tracking-tight">
            {t('faqTitle')}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Key answers about net metering, hybrid systems, and maintenance.
          </p>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
                >
                  <span className="text-sm font-bold text-[#102B50]">{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="text-center mt-6">
          <Link to="/faq" className="text-sm font-semibold text-[#0866D9] hover:underline">
            View all frequently asked questions →
          </Link>
        </div>
      </section>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialPackage={selectedPkg}
      />
    </div>
  );
}
