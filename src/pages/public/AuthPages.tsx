import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, Shield, ShieldAlert, User, ArrowRight, Info } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { UserRole } from '../../types';

const ROLE_CARDS: {
  role: UserRole;
  title: string;
  subtitle: string;
  demoEmail: string;
  route: string;
  icon: React.ReactNode;
  accent: string;
}[] = [
  {
    role: 'consumer',
    title: 'Consumer Portal',
    subtitle: 'Calculate savings, compare packages, book installation & track maintenance.',
    demoEmail: 'hamza.raza@demo.pk',
    route: '/portal/consumer',
    icon: <User className="w-5 h-5" />,
    accent: 'text-[#0866D9] bg-[#EFF6FF]',
  },
  {
    role: 'installer',
    title: 'Installer / Solar Company',
    subtitle: 'Manage packages, verification documents, quotations & field installations.',
    demoEmail: 'installer@indussun.pk',
    route: '/portal/installer',
    icon: <Building2 className="w-5 h-5" />,
    accent: 'text-[#16A34A] bg-[#16A34A]/10',
  },
  {
    role: 'admin',
    title: 'Admin Operations',
    subtitle: 'Verify solar companies, approve packages, handle bookings & complaints.',
    demoEmail: 'admin@solarconnect.pk',
    route: '/portal/admin',
    icon: <Shield className="w-5 h-5" />,
    accent: 'text-amber-700 bg-amber-50',
  },
  {
    role: 'super_admin',
    title: 'Super Admin Control',
    subtitle: 'Full platform control: admin accounts, users, analytics & global settings.',
    demoEmail: 'superadmin@solarconnect.pk',
    route: '/portal/super-admin',
    icon: <ShieldAlert className="w-5 h-5" />,
    accent: 'text-[#102B50] bg-slate-100',
  },
];

export function LoginPage() {
  const { loginAsDemoRole } = useAppStore();
  const navigate = useNavigate();

  const [emails, setEmails] = useState<Record<UserRole, string>>({
    consumer: 'hamza.raza@demo.pk',
    installer: 'installer@indussun.pk',
    admin: 'admin@solarconnect.pk',
    super_admin: 'superadmin@solarconnect.pk',
  });

  const handlePortalLogin = (role: UserRole, route: string) => {
    loginAsDemoRole(role, undefined, emails[role]);
    navigate(route);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-8">
        <h1 className="text-3xl font-extrabold text-[#102B50]">Portal Login (Frontend Demo)</h1>
        <p className="text-sm text-slate-600 mt-2">
          Select one of the four dedicated role portals below to explore SolarConnect Pakistan.
        </p>
        <div className="mt-4 p-3.5 rounded-xl bg-[#EFF6FF] border border-[#0866D9]/20 flex items-start gap-2.5 text-xs text-[#102B50]">
          <Info className="w-4 h-4 text-[#0866D9] shrink-0 mt-0.5" />
          <span>
            <strong>Demo Mode Notice:</strong> This frontend prototype uses simulated role sign-in with mock data only (no real authentication or security enforcement). Designed for seamless future Supabase Auth wiring.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROLE_CARDS.map((card) => (
          <div
            key={card.role}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_18px_-6px_rgba(16,43,80,0.08)] hover:border-[#0866D9]/45 transition-all p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-3.5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}>
                  {card.icon}
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#102B50]">{card.title}</h2>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.subtitle}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Demo Email</label>
                  <input
                    type="email"
                    value={emails[card.role]}
                    onChange={(e) => setEmails((prev) => ({ ...prev, [card.role]: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#102B50] focus:bg-white focus:outline-none focus:border-[#0866D9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Demo Passcode</label>
                  <input
                    type="password"
                    defaultValue="demo1234"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-[#102B50] focus:bg-white focus:outline-none focus:border-[#0866D9]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              {(card.role === 'consumer' || card.role === 'installer') ? (
                <Link to={`/register?role=${card.role}`} className="text-xs font-semibold text-[#0866D9] hover:underline">
                  Create Demo Account
                </Link>
              ) : (
                <span className="text-xs text-slate-400">Internal demo access</span>
              )}
              <button
                type="button"
                onClick={() => handlePortalLogin(card.role, card.route)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0866D9] text-white text-xs font-semibold hover:bg-[#0754B5] shadow-sm transition-colors"
              >
                <span>Enter {card.title.split(' ')[0]} Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { registerDemoUser } = useAppStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryRole = searchParams.get('role') === 'installer' ? 'installer' : 'consumer';

  const [role, setRole] = useState<'consumer' | 'installer'>(queryRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [companyName, setCompanyName] = useState('');

  useEffect(() => {
    setRole(queryRole);
  }, [queryRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerDemoUser({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city,
      role,
      companyName: role === 'installer' ? companyName.trim() : undefined,
    });
    navigate(role === 'installer' ? '/portal/installer' : '/portal/consumer');
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8">
        <h1 className="text-2xl font-extrabold text-[#102B50]">Register on SolarConnect (Demo)</h1>
        <p className="text-xs text-slate-600 mt-1">
          Create a demonstration account as a Pakistani Solar Consumer or Solar Installation Company.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setRole('consumer')}
            className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
              role === 'consumer' ? 'bg-white text-[#102B50] shadow-sm' : 'text-slate-600'
            }`}
          >
            Consumer Account
          </button>
          <button
            type="button"
            onClick={() => setRole('installer')}
            className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
              role === 'installer' ? 'bg-white text-[#102B50] shadow-sm' : 'text-slate-600'
            }`}
          >
            Installer / Solar Company
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {role === 'installer' && (
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Solar Company Name</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Ravi Solar Engineering"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              {role === 'installer' ? 'Contact Person Name' : 'Full Name'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ali Hassan"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.pk"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone / WhatsApp</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 1234567"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            >
              {['Lahore', 'Islamabad', 'Rawalpindi', 'Karachi', 'Faisalabad', 'Multan', 'Peshawar'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D]"
          >
            Create Demo Account &amp; Enter Portal
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          Already exploring?{' '}
          <Link to="/login" className="text-[#0866D9] font-semibold hover:underline">
            Return to Role Login Cards
          </Link>
        </p>
      </div>
    </div>
  );
}
