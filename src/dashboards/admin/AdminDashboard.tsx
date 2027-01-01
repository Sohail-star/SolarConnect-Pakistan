import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarCheck2,
  CheckCircle,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Star,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { useAppStore } from '../../services/appStore';
import { StatCard, StatusText } from '../../components/ui/StatCard';
import { formatPkr } from '../../utils/solarCalculator';
import { CITY_DISTRIBUTION_DATA } from '../../data/mockData';

export function AdminDashboard() {
  const {
    currentUser,
    updateCurrentProfile,
    users,
    companies,
    packages,
    bookings,
    maintenanceRequests,
    complaints,
    reviews,
    setCompanyVerification,
    setPackageApproval,
    updateBookingStatus,
    updateMaintenanceStatus,
    updateComplaintStatus,
    updateReviewStatus,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [profName, setProfName] = useState(currentUser?.name ?? '');
  const [profPhone, setProfPhone] = useState(currentUser?.phone ?? '');
  const [profCity, setProfCity] = useState(currentUser?.city ?? 'Lahore');

  useEffect(() => {
    if (currentUser) {
      setProfName(currentUser.name);
      setProfPhone(currentUser.phone);
      setProfCity(currentUser.city);
    }
  }, [currentUser]);

  const consumers = users.filter((u) => u.role === 'consumer');
  const pendingCompanies = companies.filter((c) => c.verificationStatus === 'pending');
  const pendingPackages = packages.filter((p) => p.approvalStatus === 'pending');
  const newBookings = bookings.filter((b) => b.status === 'pending' || b.status === 'confirmed');
  const activeInstalls = bookings.filter((b) => b.status === 'installing' || b.status === 'site_survey');
  const openMaintenance = maintenanceRequests.filter((m) => m.status !== 'resolved');

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'consumers', label: 'Consumers', icon: <Users className="w-4 h-4" /> },
    { id: 'companies', label: 'Solar Companies', icon: <Building2 className="w-4 h-4" /> },
    { id: 'verification', label: 'Company Verification', icon: <ShieldCheck className="w-4 h-4" />, badge: pendingCompanies.length },
    { id: 'package-approvals', label: 'Package Approvals', icon: <Package className="w-4 h-4" />, badge: pendingPackages.length },
    { id: 'bookings', label: 'Installation Bookings', icon: <CalendarCheck2 className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Maintenance Requests', icon: <Wrench className="w-4 h-4" />, badge: openMaintenance.length },
    { id: 'complaints', label: 'Complaints & Support', icon: <AlertTriangle className="w-4 h-4" />, badge: complaints.filter((c) => c.status !== 'resolved').length },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Admin Operations Portal"
      requiredRole="admin"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard label="Total Consumers" value={consumers.length} subtext="Registered residential & SME buyers" icon={<Users className="w-5 h-5" />} />
            <StatCard label="Pending Company Approvals" value={pendingCompanies.length} subtext="PEC / AEDB reviews queued" icon={<ShieldCheck className="w-5 h-5" />} tone="amber" />
            <StatCard label="Pending Package Approvals" value={pendingPackages.length} subtext="Awaiting catalog review" icon={<Package className="w-5 h-5" />} tone="amber" />
            <StatCard label="New Bookings" value={newBookings.length} subtext="Confirmed & awaiting survey" icon={<CalendarCheck2 className="w-5 h-5" />} tone="blue" />
            <StatCard label="Active Installations" value={activeInstalls.length} subtext="On-site mounting & wiring" icon={<CheckCircle className="w-5 h-5" />} tone="green" />
            <StatCard label="Maintenance Requests" value={openMaintenance.length} subtext="Cleaning & inverter support" icon={<Wrench className="w-5 h-5" />} tone="navy" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="text-base font-bold text-[#102B50] mb-4">Recent Operational Activities</h2>
              <div className="space-y-3">
                {bookings.slice(0, 3).map((b) => (
                  <div key={b.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#102B50] truncate">{b.id} · {b.packageTitle}</p>
                      <p className="text-[11px] text-slate-500">{b.consumerName} · {b.companyName} · {b.city}</p>
                    </div>
                    <StatusText status={b.status} />
                  </div>
                ))}
                {complaints.slice(0, 2).map((c) => (
                  <div key={c.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#102B50] truncate">{c.subject}</p>
                      <p className="text-[11px] text-slate-500">{c.companyName} · Reported by {c.reporterName}</p>
                    </div>
                    <StatusText status={c.status} />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="text-base font-bold text-[#102B50] mb-4">Installations by City (Demo)</h2>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CITY_DISTRIBUTION_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="city" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip />
                    <Bar dataKey="installations" fill="#0866D9" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'consumers' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[650px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">City</th>
                <th className="p-4">Joined</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consumers.map((u) => (
                <tr key={u.id}>
                  <td className="p-4 font-bold text-[#102B50]">{u.name}</td>
                  <td className="p-4 text-slate-600">{u.email}</td>
                  <td className="p-4 font-mono-num text-slate-600">{u.phone}</td>
                  <td className="p-4">{u.city}</td>
                  <td className="p-4 font-mono-num text-slate-500">{u.joinedAt}</td>
                  <td className="p-4"><StatusText status={u.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">City</th>
                <th className="p-4">PEC License (Demo)</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companies.map((c) => (
                <tr key={c.id}>
                  <td className="p-4 font-bold text-[#102B50]">{c.name}</td>
                  <td className="p-4">{c.city}</td>
                  <td className="p-4 font-mono-num text-xs text-slate-600">{c.pecLicenseNo}</td>
                  <td className="p-4 font-mono-num">{c.rating.toFixed(1)}</td>
                  <td className="p-4"><StatusText status={c.verificationStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'verification' && (
        <div className="space-y-4">
          {companies.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-[#102B50]">{c.name}</h3>
                  <StatusText status={c.verificationStatus} />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {c.city} · {c.pecLicenseNo} · {c.documents.length} document(s) submitted
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setCompanyVerification(c.id, 'verified')}
                  className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D]"
                >
                  Approve Verification
                </button>
                <button
                  type="button"
                  onClick={() => setCompanyVerification(c.id, 'rejected')}
                  className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'package-approvals' && (
        <div className="space-y-4">
          {packages.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-bold text-[#102B50]">{p.title}</h3>
                  <StatusText status={p.approvalStatus} />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {p.companyName} · {p.capacityKw}kW {p.systemType} · {formatPkr(p.estimatedPricePkr)}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setPackageApproval(p.id, 'approved')}
                  className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setPackageApproval(p.id, 'rejected')}
                  className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-start text-sm min-w-[760px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">Consumer</th>
                <th className="p-4">Company</th>
                <th className="p-4">Package</th>
                <th className="p-4">Status</th>
                <th className="p-4">Ops Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-mono-num font-bold text-[#102B50]">{b.id}</td>
                  <td className="p-4">{b.consumerName} ({b.city})</td>
                  <td className="p-4 text-slate-600">{b.companyName}</td>
                  <td className="p-4">{b.packageTitle}</td>
                  <td className="p-4"><StatusText status={b.status} /></td>
                  <td className="p-4">
                    <select
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value as typeof b.status)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    >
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
            <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#102B50]">{m.id} · {m.serviceType}</span>
                  <StatusText status={m.status} />
                </div>
                <p className="text-xs text-slate-500 mt-1">{m.consumerName} · {m.companyName} · {m.city}</p>
                <p className="text-sm text-slate-700 mt-2">{m.description}</p>
              </div>
              <select
                value={m.status}
                onChange={(e) => updateMaintenanceStatus(m.id, e.target.value as typeof m.status)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium shrink-0"
              >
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
                  <span className="text-sm font-bold text-[#102B50]">{c.id} · {c.subject}</span>
                  <StatusText status={c.status} />
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Reporter: {c.reporterName} ({c.reporterRole}) · Company: {c.companyName}
                </p>
                <p className="text-sm text-slate-700 mt-2">{c.description}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button type="button" onClick={() => updateComplaintStatus(c.id, 'investigating')} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
                  Investigate
                </button>
                <button type="button" onClick={() => updateComplaintStatus(c.id, 'resolved', 'Resolved by Admin Operations')} className="px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                  Resolve
                </button>
              </div>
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
                <p className="text-xs text-slate-500 mt-0.5">{r.consumerName} · {r.packageTitle}</p>
                <p className="text-sm text-slate-700 mt-2">{r.comment}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button type="button" onClick={() => updateReviewStatus(r.id, 'published')} className="px-3 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold">
                  Publish
                </button>
                <button type="button" onClick={() => updateReviewStatus(r.id, 'hidden')} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
                  Hide
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">Operational Summary Report (Demo)</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CITY_DISTRIBUTION_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="city" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="installations" name="Completed Installations" fill="#16A34A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="max-w-lg bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">Admin Profile</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCurrentProfile({ name: profName, phone: profPhone, city: profCity });
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
              <input type="text" value={profName} onChange={(e) => setProfName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
              <input type="text" value={profPhone} onChange={(e) => setProfPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Assigned Region</label>
              <input type="text" value={profCity} onChange={(e) => setProfCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
              Update Profile
            </button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
