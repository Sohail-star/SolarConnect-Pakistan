import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone, Mail, MapPin, Scale, ChevronDown } from 'lucide-react';
import { useAppStore } from '../services/appStore';
import { BrandMark } from '../components/ui/SolarIllustrations';
import { LanguageSelector } from '../components/ui/Controls';

export function PublicLayout() {
  const { t, currentUser, compareIds, settings, showToast } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const moreRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const roleDashboardPath =
    currentUser?.role === 'super_admin'
      ? '/portal/super-admin'
      : currentUser?.role === 'admin'
      ? '/portal/admin'
      : currentUser?.role === 'installer'
      ? '/portal/installer'
      : '/portal/consumer';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast(`Subscribed ${newsletterEmail} to demo solar alerts.`);
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#102B50]">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#102B50] whitespace-nowrap shrink-0"
          >
            <BrandMark className="w-8 h-8 shrink-0" />
            <span>{t('brandName')}</span>
          </Link>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0866D9] font-semibold' : ''
                }`
              }
            >
              {t('navHome')}
            </NavLink>
            <NavLink
              to="/packages"
              className={({ isActive }) =>
                `hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0866D9] font-semibold' : ''
                }`
              }
            >
              {t('navPackages')}
            </NavLink>
            <NavLink
              to="/calculator"
              className={({ isActive }) =>
                `hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0866D9] font-semibold' : ''
                }`
              }
            >
              {t('navCalculator')}
            </NavLink>
            <NavLink
              to="/companies"
              className={({ isActive }) =>
                `hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0866D9] font-semibold' : ''
                }`
              }
            >
              {t('navCompanies')}
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#0866D9] font-semibold' : ''
                }`
              }
            >
              {t('navServices')}
            </NavLink>

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((p) => !p)}
                className="inline-flex items-center gap-1 hover:text-[#0866D9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Resources</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreOpen && (
                <div className="absolute end-0 mt-2 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 z-50">
                  <Link
                    to="/compare"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0866D9]"
                  >
                    Compare ({compareIds.length})
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0866D9]"
                  >
                    {t('navAbout')}
                  </Link>
                  <Link
                    to="/faq"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0866D9]"
                  >
                    {t('navFaq')}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0866D9]"
                  >
                    {t('navContact')}
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language + Primary Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageSelector compact />
            <button
              type="button"
              onClick={() => navigate(currentUser ? roleDashboardPath : '/login')}
              className="px-4 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5] transition-colors whitespace-nowrap shrink-0"
            >
              {currentUser ? t('dashboardBtn') : t('loginBtn')}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <LanguageSelector compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg border border-slate-200 text-[#102B50] hover:bg-slate-50"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
            {[
              { to: '/', label: t('navHome') },
              { to: '/packages', label: t('navPackages') },
              { to: '/compare', label: `Compare (${compareIds.length})` },
              { to: '/calculator', label: t('navCalculator') },
              { to: '/companies', label: t('navCompanies') },
              { to: '/services', label: t('navServices') },
              { to: '/about', label: t('navAbout') },
              { to: '/faq', label: t('navFaq') },
              { to: '/contact', label: t('navContact') },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0866D9]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-slate-100 flex gap-2">
              <Link
                to={currentUser ? roleDashboardPath : '/login'}
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold"
              >
                {currentUser ? t('dashboardBtn') : t('loginBtn')}
              </Link>
              {!currentUser && (
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-[#102B50]"
                >
                  Register
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Compare Floating Bar (only when >=1 item in compare & not overwhelming mobile sticky height) */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 start-4 z-30 hidden sm:flex items-center gap-3 bg-[#102B50] text-white px-4 py-2.5 rounded-xl shadow-lg border border-white/10">
          <Scale className="w-4 h-4 text-[#FBBF24]" />
          <span className="text-xs font-medium tabular-nums">{compareIds.length} package(s) selected</span>
          <Link
            to="/compare"
            className="text-xs font-semibold bg-[#0866D9] hover:bg-[#0754B5] px-3 py-1 rounded-md transition-colors"
          >
            Compare Now
          </Link>
        </div>
      )}

      {/* WhatsApp Support Floating Action */}
      <a
        href={`https://wa.me/${settings.supportWhatsapp.replace(/[^0-9]/g, '')}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 end-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#16A34A] text-white text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#15803D] transition-colors"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">{t('whatsappSupport')}</span>
      </a>

      {/* Professional Footer */}
      <footer className="bg-[#102B50] text-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2.5 text-white font-bold text-lg">
                <BrandMark className="w-8 h-8" />
                <span>{t('brandName')}</span>
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {t('tagline')}. Connecting Pakistani homeowners and businesses with solar packages, installation booking, and ongoing maintenance.
              </p>
              <p className="mt-3 text-xs text-slate-400">{t('demoNotice')}</p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-3">{t('quickLinks')}</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/packages" className="hover:text-white">Solar Packages (3kW–15kW)</Link></li>
                <li><Link to="/calculator" className="hover:text-white">Solar Savings Calculator</Link></li>
                <li><Link to="/companies" className="hover:text-white">Solar Companies</Link></li>
                <li><Link to="/services" className="hover:text-white">Maintenance &amp; Services</Link></li>
                <li><Link to="/login" className="hover:text-white">Role Portals &amp; Login</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-3">{t('supportHeading')}</h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  <span className="tabular-nums">{settings.supportPhone}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  <span>{settings.supportEmail}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  <span>Blue Area, Islamabad, Pakistan</span>
                </li>
                <li className="pt-1 flex gap-4 text-xs text-slate-300">
                  <Link to="/about" className="hover:text-white">About Us</Link>
                  <Link to="/faq" className="hover:text-white">FAQ</Link>
                  <Link to="/contact" className="hover:text-white">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-3">{t('stayUpdated')}</h4>
              <p className="text-xs text-slate-300 mb-3">
                Get demo updates on net-metering tariffs and solar package pricing in Pakistan.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FBBF24]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold hover:bg-[#0754B5] whitespace-nowrap shrink-0"
                >
                  {t('subscribeBtn')}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 SolarConnect Pakistan. Frontend Demo Build (Supabase-Ready Architecture).</p>
            <div className="flex items-center gap-4">
              <Link to="/about" className="hover:text-white">Privacy &amp; Demo Terms</Link>
              <Link to="/register" className="hover:text-white">Register Account</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
