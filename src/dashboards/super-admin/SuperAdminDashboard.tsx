import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarCheck2,
  LayoutDashboard,
  Package,
  Settings,
  ShieldAlert,
  Star,
  Trash2,
  UserPlus,
  Users,
  Wrench,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { useAppStore } from '../../services/appStore';
import { StatCard, StatusText } from '../../components/ui/StatCard';
import { formatPkr } from '../../utils/solarCalculator';
import { CITY_DISTRIBUTION_DATA, PLATFORM_GROWTH_DATA } from '../../data/mockData';
import { Modal } from '../../components/ui/Modal';

export function SuperAdminDashboard() {
  const {
    users,
    companies,
    packages,
    bookings,
    maintenanceRequests,
    complaints,
    reviews,
    settings,
    addAdminUser,
    toggleUserStatus,
    deleteUser,
    setCompanyVerification,
    setPackageApproval,
    deletePackage,
    updateBookingStatus,
    updateMaintenanceStatus,
    updateComplaintStatus,
    updateReviewStatus,
    deleteReview,
    updatePlatformSettings,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('+92 300 0000000');
  const [adminCity, setAdminCity] = useState('Islamabad');

  // Settings form state
  const [platPhone, setPlatPhone] = useState(settings.supportPhone);
  const [platWhatsapp, setPlatWhatsapp] = useState(settings.supportWhatsapp);
  const [platEmail, setPlatEmail] = useState(settings.supportEmail);
  const [platTariff, setPlatTariff] = useState(String(settings.defaultTariffPkrPerUnit));
  const [platBanner, setPlatBanner] = useState(settings.maintenanceAlertBanner);
  const [netMeteringOn, setNetMeteringOn] = useState(settings.netMeteringEnabled);

  useEffect(() => {
    setPlatPhone(settings.supportPhone);
    setPlatWhatsapp(settings.supportWhatsapp);
    setPlatEmail(settings.supportEmail);
    setPlatTariff(String(settings.defaultTariffPkrPerUnit));
    setPlatBanner(settings.maintenanceAlertBanner);
    setNetMeteringOn(settings.netMeteringEnabled);
  }, [settings]);

  const admins = users.filter((u) => u.role === 'admin');
  const verifiedCompanies = companies.filter((c) => c.verificationStatus === 'verified');
  const pendingApprovals =
    companies.filter((c) => c.verificationStatus === 'pending').length +
    packages.filter((p) => p.approvalStatus === 'pending').length;

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'admins', label: 'Admin Management', icon: <ShieldAlert className="w-4 h-4" />, badge: admins.length },
    { id: 'users', label: 'User Management', icon: <Users className="w-4 h-4" />, badge: users.length },
    { id: 'companies', label: 'Company Management', icon: <Building2 className="w-4 h-4" /> },
    { id: 'packages', label: 'Package Management', icon: <Package className="w-4 h-4" /> },
    { id: 'bookings', label: 'Installation Bookings', icon: <CalendarCheck2 className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Maintenance Management', icon: <Wrench className="w-4 h-4" /> },
    { id: 'complaints', label: 'Complaints', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'analytics', label: 'Reports & Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Platform Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    addAdminUser({
      name: adminName.trim(),
      email: adminEmail.trim(),
      phone: adminPhone.trim(),
      city: adminCity,
    });
    setAdminName('');
    setAdminEmail('');
    setAdminModalOpen(false);
  };

  return (
    <DashboardLayout
      portalTitle="Super Admin Control Center"
      requiredRole="super_admin"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Users" value={users.length} subtext={`${admins.length} Admins · Demo roster`} icon={<Users className="w-5 h-5" />} />
            <StatCard label="Total / Verified Companies" value={`${companies.length} / ${verifiedCompanies.length}`} subtext="EPC partners across Pakistan" icon={<Building2 className="w-5 h-5" />} tone="green" />
            <StatCard label="Total Packages & Bookings" value={`${packages.length} / ${bookings.length}`} subtext="Active catalog & orders" icon={<Package className="w-5 h-5" />} tone="blue" />
            <StatCard label="Pending Approvals & Maint." value={`${pendingApprovals} / ${maintenanceRequests.length}`} subtext="Governance & service queue" icon={<ShieldAlert className="w-5 h-5" />} tone="amber" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 min-w-0 bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="text-base font-bold text-[#102B50] mb-4">Platform Growth — Bookings &amp; Maintenance (Demo)</h2>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PLATFORM_GROWTH_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="bookings" name="Install Bookings" stroke="#0866D9" fill="#EFF6FF" strokeWidth={2} />
                    <Area type="monotone" dataKey="maintenance" name="Maintenance Requests" stroke="#16A34A" fill="#DCFCE7" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#102B50]">Recent Platform Activities</h2>
              {bookings.slice(0, 3).map((b) => (
                <div key={b.id} className="p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between gap-2">
                    <span className="text-xs font-bold text-[#102B50]">{b.id}</span>
                    <StatusText status={b.status} />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{b.consumerName} booked {b.packageTitle}</p>
                </div>
              ))}
              {complaints.slice(0, 2).map((c) => (
                <div key={c.id} className="p-3 rounded-lg border border-slate-200">
                  <div className="flex justify-between gap-2">
                    <span className="text-xs font-bold text-[#102B50]">{c.id}</span>
                    <StatusText status={c.status} />
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{c.subject}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'admins' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#102B50]">Operations Admins ({admins.length})</h2>
            <button
              type="button"
              onClick={() => setAdminModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Admin</span>
            </button>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-start text-sm min-w-[650px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="p-4">Admin Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">City</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {admins.map((a) => (
                  <tr key={a.id}>
                    <td className="p-4 font-bold text-[#102B50]">{a.name}</td>
                    <td className="p-4 text-slate-600">{a.email}</td>
                    <td className="p-4">{a.city}</td>
                    <td className="p-4"><StatusText status={a.status} /></td>
                    <td className="p-4 flex gap-2">
                      <button type="button" onClick={() => toggleUserStatus(a.id)} className="px-3 py-1 rounded border border-slate-200 text-xs font-semibold">
                        {a.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                      <button type="button" onClick={() => deleteUser(a.id)} className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete admin">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">City</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-4">
                    <p className="font-bold text-[#102B50]">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.email}</p>
                  </td>
                  <td className="p-4 text-xs font-semibold uppercase text-slate-600">{u.role.replace('_', ' ')}</td>
                  <td className="p-4">{u.city}</td>
                  <td className="p-4"><StatusText status={u.status} /></td>
                  <td className="p-4 flex gap-2">
                    {u.role !== 'super_admin' && (
                      <>
                        <button type="button" onClick={() => toggleUserStatus(u.id)} className="px-3 py-1 rounded border border-slate-200 text-xs font-semibold">
                          {u.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                        <button type="button" onClick={() => deleteUser(u.id)} className="p-1.5 rounded border border-slate-200 text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="space-y-4">
          {companies.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-[#102B50]">{c.name}</h3>
                  <StatusText status={c.verificationStatus} />
                </div>
                <p className="text-xs text-slate-500 mt-1">{c.city} · {c.pecLicenseNo} · {c.completedInstallations} installs (demo)</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button type="button" onClick={() => setCompanyVerification(c.id, 'verified')} className="px-3.5 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                  Verify
                </button>
                <button type="button" onClick={() => setCompanyVerification(c.id, 'pending')} className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold">
                  Set Pending
                </button>
                <button type="button" onClick={() => setCompanyVerification(c.id, 'rejected')} className="px-3.5 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'packages' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[740px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">Package</th>
                <th className="p-4">Company</th>
                <th className="p-4">Price</th>
                <th className="p-4">Approval</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {packages.map((p) => (
                <tr key={p.id}>
                  <td className="p-4 font-bold text-[#102B50]">{p.title} ({p.capacityKw}kW)</td>
                  <td className="p-4 text-slate-600">{p.companyName}</td>
                  <td className="p-4 font-mono-num font-semibold">{formatPkr(p.estimatedPricePkr)}</td>
                  <td className="p-4"><StatusText status={p.approvalStatus} /></td>
                  <td className="p-4 flex gap-2">
                    <button type="button" onClick={() => setPackageApproval(p.id, 'approved')} className="px-2.5 py-1 rounded bg-[#16A34A] text-white text-xs font-semibold">Approve</button>
                    <button type="button" onClick={() => setPackageApproval(p.id, 'rejected')} className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold">Reject</button>
                    <button type="button" onClick={() => deletePackage(p.id)} className="p-1.5 rounded border border-slate-200 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[740px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Consumer</th>
                <th className="p-4">Company</th>
                <th className="p-4">Est. Value</th>
                <th className="p-4">Status</th>
                <th className="p-4">Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-mono-num font-bold">{b.id}</td>
                  <td className="p-4">{b.consumerName} ({b.city})</td>
                  <td className="p-4">{b.companyName}</td>
                  <td className="p-4 font-mono-num">{formatPkr(b.estimatedPricePkr)}</td>
                  <td className="p-4"><StatusText status={b.status} /></td>
                  <td className="p-4">
                    <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value as typeof b.status)} className="px-2 py-1 rounded border border-slate-200 text-xs">
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="site_survey">Site Survey</option>
                      <option value="installing">Installing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="space-y-4">
          {maintenanceRequests.map((m) => (
            <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#102B50]">{m.id} · {m.serviceType} ({m.systemCapacityKw}kW)</p>
                <p className="text-xs text-slate-500">{m.consumerName} · {m.companyName} · {m.city}</p>
              </div>
              <select value={m.status} onChange={(e) => updateMaintenanceStatus(m.id, e.target.value as typeof m.status)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                <option value="open">Open</option>
                <option value="scheduled">Scheduled</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="space-y-4">
          {complaints.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#102B50]">{c.subject}</span>
                  <StatusText status={c.status} />
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{c.reporterName} vs. {c.companyName}</p>
                <p className="text-sm text-slate-700 mt-2">{c.description}</p>
              </div>
              <button type="button" onClick={() => updateComplaintStatus(c.id, 'resolved', 'Resolved by Super Admin')} className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold shrink-0">
                Mark Resolved
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#102B50]">{r.companyName} · {r.rating}/5</span>
                  <StatusText status={r.status} />
                </div>
                <p className="text-sm text-slate-700 mt-1">{r.comment}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button type="button" onClick={() => updateReviewStatus(r.id, 'published')} className="px-3 py-1.5 rounded bg-[#0866D9] text-white text-xs font-semibold">Publish</button>
                <button type="button" onClick={() => updateReviewStatus(r.id, 'hidden')} className="px-3 py-1.5 rounded border border-slate-200 text-xs font-semibold">Hide</button>
                <button type="button" onClick={() => deleteReview(r.id)} className="p-1.5 rounded border border-slate-200 text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="min-w-0 bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-base font-bold text-[#102B50] mb-4">Estimated GMV Growth (PKR Millions · Demo)</h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PLATFORM_GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenueMillions" name="PKR (M)" stroke="#0866D9" fill="#DBEAFE" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="min-w-0 bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-base font-bold text-[#102B50] mb-4">Installations Across Pakistani Cities (Demo)</h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CITY_DISTRIBUTION_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="city" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="installations" name="Installations" fill="#16A34A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-2xl bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">Global Platform Settings</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePlatformSettings({
                supportPhone: platPhone,
                supportWhatsapp: platWhatsapp,
                supportEmail: platEmail,
                defaultTariffPkrPerUnit: Number(platTariff) || 48,
                maintenanceAlertBanner: platBanner,
                netMeteringEnabled: netMeteringOn,
              });
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Support Phone</label>
                <input type="text" value={platPhone} onChange={(e) => setPlatPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Support WhatsApp</label>
                <input type="text" value={platWhatsapp} onChange={(e) => setPlatWhatsapp(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Support Email</label>
                <input type="email" value={platEmail} onChange={(e) => setPlatEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Default Calculator Tariff (PKR/Unit)</label>
                <input type="number" value={platTariff} onChange={(e) => setPlatTariff(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Seasonal Maintenance Notice</label>
              <input type="text" value={platBanner} onChange={(e) => setPlatBanner(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <label className="flex items-center gap-2 text-sm text-[#102B50]">
              <input type="checkbox" checked={netMeteringOn} onChange={(e) => setNetMeteringOn(e.target.checked)} />
              <span>Display Net Metering estimator &amp; badges across platform</span>
            </label>
            <button type="submit" className="px-6 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
              Save Global Settings
            </button>
          </form>
        </div>
      )}

      <Modal open={adminModalOpen} onClose={() => setAdminModalOpen(false)} title="Create New Admin Account">
        <form onSubmit={handleCreateAdmin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
            <input type="text" required value={adminName} onChange={(e) => setAdminName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
            <input type="email" required value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
              <input type="text" required value={adminPhone} onChange={(e) => setAdminPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <input type="text" required value={adminCity} onChange={(e) => setAdminCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setAdminModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">Create Admin</button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
