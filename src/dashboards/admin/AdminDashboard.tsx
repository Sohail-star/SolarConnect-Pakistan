import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarCheck2,
  CheckCircle,
  FileCheck2,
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
import { BookingStatus, ComplaintItem, MaintenanceStatus } from '../../types';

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
    toggleUserStatus,
    setCompanyVerification,
    updateCompanyDocumentStatus,
    setPackageApproval,
    updateBookingStatus,
    updateMaintenanceStatus,
    updateComplaintStatus,
    updateReviewStatus,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [consumerSearch, setConsumerSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<'all' | BookingStatus>('all');
  const [bookingNotesDraft, setBookingNotesDraft] = useState<Record<string, string>>({});
  const [mntNotesDraft, setMntNotesDraft] = useState<Record<string, string>>({});
  const [complaintNoteDraft, setComplaintNoteDraft] = useState<Record<string, string>>({});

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
  const filteredConsumers = consumers.filter((u) => {
    const q = consumerSearch.trim().toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
    );
  });
  const filteredBookings = bookings.filter((b) =>
    bookingStatusFilter === 'all' ? true : b.status === bookingStatusFilter
  );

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
                {bookings.length === 0 && complaints.length === 0 ? (
                  <p className="text-sm text-slate-500">No recent activities in operations queue.</p>
                ) : (
                  <>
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
                  </>
                )}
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
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="text"
              value={consumerSearch}
              onChange={(e) => setConsumerSearch(e.target.value)}
              placeholder="Search consumer by name, email, or city..."
              className="w-full sm:max-w-sm px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
            <span className="text-xs font-semibold text-slate-500">{filteredConsumers.length} consumer(s)</span>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            {filteredConsumers.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No consumers match your search.</div>
            ) : (
              <table className="w-full text-start text-sm min-w-[700px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email &amp; Phone</th>
                    <th className="p-4">City</th>
                    <th className="p-4">Joined</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredConsumers.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4 font-bold text-[#102B50]">{u.name}</td>
                      <td className="p-4 text-slate-600">
                        <p>{u.email}</p>
                        <p className="text-xs font-mono-num text-slate-400">{u.phone}</p>
                      </td>
                      <td className="p-4">{u.city}</td>
                      <td className="p-4 font-mono-num text-slate-500">{u.joinedAt}</td>
                      <td className="p-4"><StatusText status={u.status} /></td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => toggleUserStatus(u.id)}
                          className="px-3 py-1 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                        >
                          {u.status === 'active' ? 'Suspend' : 'Reactivate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          {companies.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No solar companies listed.</div>
          ) : (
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
          )}
        </div>
      )}

      {activeTab === 'verification' && (
        <div className="space-y-4">
          {companies.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No company verification records in queue.</div>
          ) : (
            companies.map((c) => (
              <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-base font-bold text-[#102B50]">{c.name}</h3>
                      <StatusText status={c.verificationStatus} />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {c.city} · {c.pecLicenseNo} · {c.documents.length} document(s) submitted
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCompanyVerification(c.id, 'verified')}
                      className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-[#15803D]"
                    >
                      Approve Verification
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompanyVerification(c.id, 'pending')}
                      className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold"
                    >
                      Set Pending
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

                {c.documents.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#0866D9]" />
                      <span>Submitted Documents</span>
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {c.documents.map((doc) => (
                        <div key={doc.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <p className="font-semibold text-[#102B50] truncate">{doc.name}</p>
                            <p className="text-[11px] text-slate-500">{doc.type} · {doc.uploadedAt}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <StatusText status={doc.status} />
                            <button type="button" onClick={() => updateCompanyDocumentStatus(c.id, doc.id, 'verified')} className="px-2 py-1 rounded bg-[#16A34A] text-white text-[11px] font-semibold">
                              Verify
                            </button>
                            <button type="button" onClick={() => updateCompanyDocumentStatus(c.id, doc.id, 'rejected')} className="px-2 py-1 rounded border border-red-200 text-red-600 text-[11px] font-semibold">
                              Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'package-approvals' && (
        <div className="space-y-4">
          {packages.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No packages awaiting review.</div>
          ) : (
            packages.map((p) => (
              <div key={p.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-bold text-[#102B50]">{p.title}</h3>
                    <StatusText status={p.approvalStatus} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {p.companyName} · {p.capacityKw}kW {p.systemType} · {formatPkr(p.estimatedPricePkr)}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {p.panels} · {p.inverter} · {p.battery}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPackageApproval(p.id, 'approved')}
                    className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setPackageApproval(p.id, 'pending')}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold"
                  >
                    Pending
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
            ))
          )}
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#102B50]">Filter by Operational Stage:</span>
            <select
              value={bookingStatusFilter}
              onChange={(e) => setBookingStatusFilter(e.target.value as 'all' | BookingStatus)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#102B50]"
            >
              <option value="all">All Stages ({bookings.length})</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="site_survey">Site Survey</option>
              <option value="installing">Installing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            {filteredBookings.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No bookings match this stage filter.</div>
            ) : (
              <table className="w-full text-start text-sm min-w-[840px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Consumer</th>
                    <th className="p-4">Company &amp; Package</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Ops Stage &amp; Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBookings.map((b) => (
                    <tr key={b.id}>
                      <td className="p-4 font-mono-num font-bold text-[#102B50]">{b.id}</td>
                      <td className="p-4">
                        <p className="font-medium">{b.consumerName} ({b.city})</p>
                        <p className="text-xs font-mono-num text-slate-400">{b.consumerPhone}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-medium text-[#102B50]">{b.packageTitle}</p>
                        <p className="text-xs text-slate-500">{b.companyName}</p>
                      </td>
                      <td className="p-4">
                        <StatusText status={b.status} />
                        <p className="text-[11px] font-mono-num text-slate-400 mt-0.5">{b.progressPercent}%</p>
                      </td>
                      <td className="p-4 space-y-2">
                        <select
                          value={b.status}
                          onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="site_survey">Site Survey</option>
                          <option value="installing">Installing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={bookingNotesDraft[b.id] ?? b.notes}
                            onChange={(e) => setBookingNotesDraft((p) => ({ ...p, [b.id]: e.target.value }))}
                            placeholder="Ops note..."
                            className="w-40 px-2 py-1 rounded border border-slate-200 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, b.status, b.progressPercent, bookingNotesDraft[b.id] ?? b.notes)}
                            className="px-2 py-1 rounded bg-[#0866D9] text-white text-[11px] font-semibold"
                          >
                            Save
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="space-y-4">
          {maintenanceRequests.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No maintenance requests in queue.</div>
          ) : (
            maintenanceRequests.map((m) => (
              <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                    onChange={(e) => updateMaintenanceStatus(m.id, e.target.value as MaintenanceStatus)}
                    className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium shrink-0"
                  >
                    <option value="open">Open</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={mntNotesDraft[m.id] ?? m.technicianNotes ?? ''}
                    onChange={(e) => setMntNotesDraft((p) => ({ ...p, [m.id]: e.target.value }))}
                    placeholder="Add technician dispatch / follow-up note..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => updateMaintenanceStatus(m.id, m.status, mntNotesDraft[m.id] ?? m.technicianNotes ?? '')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold shrink-0"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="space-y-4">
          {complaints.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No support complaints queued.</div>
          ) : (
            complaints.map((c) => (
              <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-bold text-[#102B50]">{c.id} · {c.subject}</span>
                      <StatusText status={c.status} />
                      <span className={`text-[11px] font-semibold uppercase ${c.priority === 'high' ? 'text-red-600' : 'text-slate-500'}`}>
                        {c.priority} priority
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Reporter: {c.reporterName} ({c.reporterRole}) · Company: {c.companyName}
                    </p>
                    <p className="text-sm text-slate-700 mt-2">{c.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <select
                      value={c.priority}
                      onChange={(e) => updateComplaintStatus(c.id, c.status, undefined, e.target.value as ComplaintItem['priority'])}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                    >
                      <option value="normal">Normal Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                    <button type="button" onClick={() => updateComplaintStatus(c.id, 'investigating', complaintNoteDraft[c.id] ?? c.resolutionNote)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
                      Investigate
                    </button>
                    <button type="button" onClick={() => updateComplaintStatus(c.id, 'resolved', complaintNoteDraft[c.id] ?? c.resolutionNote ?? 'Resolved by Admin Operations')} className="px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                      Resolve
                    </button>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={complaintNoteDraft[c.id] ?? c.resolutionNote ?? ''}
                    onChange={(e) => setComplaintNoteDraft((p) => ({ ...p, [c.id]: e.target.value }))}
                    placeholder="Write operational resolution note..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => updateComplaintStatus(c.id, c.status, complaintNoteDraft[c.id] ?? c.resolutionNote ?? '')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold shrink-0"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No reviews to moderate.</div>
          ) : (
            reviews.map((r) => (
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
                  <button type="button" onClick={() => updateReviewStatus(r.id, 'flagged')} className="px-3 py-1.5 rounded-lg border border-amber-300 text-amber-700 text-xs font-semibold">
                    Flag
                  </button>
                  <button type="button" onClick={() => updateReviewStatus(r.id, 'hidden')} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold">
                    Hide
                  </button>
                </div>
              </div>
            ))
          )}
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
