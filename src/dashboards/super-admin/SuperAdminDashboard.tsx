import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  CalendarCheck2,
  Edit3,
  FileCheck2,
  LayoutDashboard,
  Package,
  Plus,
  RotateCcw,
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
import {
  BookingStatus,
  ComplaintItem,
  MaintenanceStatus,
  SolarPackage,
  UserAccount,
  UserRole,
} from '../../types';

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
    addUserAccount,
    updateUserAccount,
    toggleUserStatus,
    deleteUser,
    addCompany,
    deleteCompany,
    setCompanyVerification,
    updateCompanyDocumentStatus,
    addPackage,
    updatePackage,
    setPackageApproval,
    deletePackage,
    updateBookingStatus,
    deleteBooking,
    updateMaintenanceStatus,
    deleteMaintenanceRequest,
    updateComplaintStatus,
    updateReviewStatus,
    deleteReview,
    updatePlatformSettings,
    broadcastNotification,
    resetDemoData,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');

  // Admin & User management modals/filters
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPhone, setAdminPhone] = useState('+92 300 0000000');
  const [adminCity, setAdminCity] = useState('Islamabad');

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('+92 300 1234567');
  const [newUserCity, setNewUserCity] = useState('Lahore');
  const [newUserRole, setNewUserRole] = useState<UserRole>('consumer');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | UserRole>('all');
  const [userSearch, setUserSearch] = useState('');
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);

  // Company modal
  const [compModalOpen, setCompModalOpen] = useState(false);
  const [compName, setCompName] = useState('');
  const [compTagline, setCompTagline] = useState('');
  const [compCity, setCompCity] = useState('Lahore');
  const [compPec, setCompPec] = useState('PEC-C4-2026-991');
  const [compPhone, setCompPhone] = useState('+92 300 5551234');
  const [compEmail, setCompEmail] = useState('');

  // Package create / edit modal
  const [pkgModalOpen, setPkgModalOpen] = useState(false);
  const [newPkgTitle, setNewPkgTitle] = useState('');
  const [newPkgCap, setNewPkgCap] = useState<3 | 5 | 10 | 15>(5);
  const [newPkgType, setNewPkgType] = useState<'Hybrid' | 'On-Grid' | 'Off-Grid'>('Hybrid');
  const [newPkgCompanyId, setNewPkgCompanyId] = useState(companies[0]?.id ?? 'comp-1');
  const [newPkgPanels, setNewPkgPanels] = useState('9 × Longi Hi-MO 6 (585W)');
  const [newPkgInverter, setNewPkgInverter] = useState('Inverex Nitrox 6kW Dual MPPT');
  const [newPkgBattery, setNewPkgBattery] = useState('1 × 5.12kWh LiFePO4 Lithium');
  const [newPkgPrice, setNewPkgPrice] = useState('850000');
  const [editingPkg, setEditingPkg] = useState<SolarPackage | null>(null);

  // Booking / Maintenance / Complaint inline notes
  const [bookingNotesDraft, setBookingNotesDraft] = useState<Record<string, string>>({});
  const [mntNotesDraft, setMntNotesDraft] = useState<Record<string, string>>({});
  const [complaintNoteDraft, setComplaintNoteDraft] = useState<Record<string, string>>({});

  // Broadcast notification
  const [notifRole, setNotifRole] = useState<UserRole | 'all'>('all');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');

  // Settings form state
  const [platName, setPlatName] = useState(settings.platformName);
  const [platPhone, setPlatPhone] = useState(settings.supportPhone);
  const [platWhatsapp, setPlatWhatsapp] = useState(settings.supportWhatsapp);
  const [platEmail, setPlatEmail] = useState(settings.supportEmail);
  const [platTariff, setPlatTariff] = useState(String(settings.defaultTariffPkrPerUnit));
  const [platBanner, setPlatBanner] = useState(settings.maintenanceAlertBanner);
  const [netMeteringOn, setNetMeteringOn] = useState(settings.netMeteringEnabled);
  const [autoApprovePkgs, setAutoApprovePkgs] = useState(settings.autoApproveVerifiedCompanyPackages);

  useEffect(() => {
    setPlatName(settings.platformName);
    setPlatPhone(settings.supportPhone);
    setPlatWhatsapp(settings.supportWhatsapp);
    setPlatEmail(settings.supportEmail);
    setPlatTariff(String(settings.defaultTariffPkrPerUnit));
    setPlatBanner(settings.maintenanceAlertBanner);
    setNetMeteringOn(settings.netMeteringEnabled);
    setAutoApprovePkgs(settings.autoApproveVerifiedCompanyPackages);
  }, [settings]);

  const admins = users.filter((u) => u.role === 'admin');
  const verifiedCompanies = companies.filter((c) => c.verificationStatus === 'verified');
  const pendingApprovals =
    companies.filter((c) => c.verificationStatus === 'pending').length +
    packages.filter((p) => p.approvalStatus === 'pending').length;

  const filteredUsers = users.filter((u) => {
    const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
    const q = userSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'admins', label: 'Admin Management', icon: <ShieldAlert className="w-4 h-4" />, badge: admins.length },
    { id: 'users', label: 'User Management', icon: <Users className="w-4 h-4" />, badge: users.length },
    { id: 'companies', label: 'Company Management', icon: <Building2 className="w-4 h-4" />, badge: companies.length },
    { id: 'packages', label: 'Package Management', icon: <Package className="w-4 h-4" />, badge: packages.length },
    { id: 'bookings', label: 'Installation Bookings', icon: <CalendarCheck2 className="w-4 h-4" />, badge: bookings.length },
    { id: 'maintenance', label: 'Maintenance Management', icon: <Wrench className="w-4 h-4" />, badge: maintenanceRequests.length },
    { id: 'complaints', label: 'Complaints', icon: <AlertTriangle className="w-4 h-4" />, badge: complaints.filter((c) => c.status !== 'resolved').length },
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

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    addUserAccount({
      name: newUserName.trim(),
      email: newUserEmail.trim(),
      phone: newUserPhone.trim(),
      city: newUserCity,
      role: newUserRole,
    });
    setNewUserName('');
    setNewUserEmail('');
    setUserModalOpen(false);
  };

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = compName.trim();
    addCompany({
      name: cleanName,
      tagline: compTagline.trim() || 'Solar EPC & Maintenance Partner',
      city: compCity,
      serviceAreas: [compCity],
      pecLicenseNo: compPec.trim(),
      verificationStatus: 'verified',
      yearsExperience: 3,
      phone: compPhone.trim(),
      whatsapp: compPhone.trim(),
      email: compEmail.trim() || 'contact@company.pk',
      address: `${compCity}, Pakistan`,
      description: 'Added by Super Admin for nationwide solar installation coverage.',
      brandCode: cleanName.slice(0, 3).toUpperCase(),
      accentColor: '#0866D9',
    });
    setCompName('');
    setCompTagline('');
    setCompEmail('');
    setCompModalOpen(false);
  };

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    const comp = companies.find((c) => c.id === newPkgCompanyId) ?? companies[0];
    addPackage({
      title: newPkgTitle.trim(),
      capacityKw: newPkgCap,
      systemType: newPkgType,
      panels: newPkgPanels.trim(),
      panelCount: newPkgCap === 3 ? 6 : newPkgCap === 5 ? 9 : newPkgCap === 10 ? 18 : 26,
      inverter: newPkgInverter.trim(),
      battery: newPkgBattery.trim(),
      estimatedPricePkr: Number(newPkgPrice) || 850000,
      monthlyEstGenerationKwh: newPkgCap * 125,
      warrantyYears: '25 Yr Panel · 5 Yr Inverter',
      companyId: comp.id,
      companyName: comp.name,
      approvalStatus: 'approved',
      specifications: {
        roofSpaceSqFt: newPkgCap * 72,
        installationDays: '2–3 Days',
        netMeteringIncluded: newPkgCap >= 5,
        structureType: '14-Gauge Galvanized L2',
        monitoringApp: true,
        idealFor: `Pakistani homes & offices requiring ${newPkgCap}kW solar output`,
      },
    });
    setNewPkgTitle('');
    setPkgModalOpen(false);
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
            <StatCard label="Total Users" value={users.length} subtext={`${admins.length} Admins · Full roster control`} icon={<Users className="w-5 h-5" />} />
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
              {bookings.length === 0 && complaints.length === 0 ? (
                <p className="text-xs text-slate-500">No recent platform events logged.</p>
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'admins' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#102B50]">Operations Admins ({admins.length})</h2>
              <p className="text-xs text-slate-500">Create, edit, suspend, or remove operations admin accounts.</p>
            </div>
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
            {admins.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No admin accounts created yet.</div>
            ) : (
              <table className="w-full text-start text-sm min-w-[650px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="p-4">Admin Name</th>
                    <th className="p-4">Email &amp; Phone</th>
                    <th className="p-4">City</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {admins.map((a) => (
                    <tr key={a.id}>
                      <td className="p-4 font-bold text-[#102B50]">{a.name}</td>
                      <td className="p-4 text-slate-600">
                        <p>{a.email}</p>
                        <p className="text-xs text-slate-400 font-mono-num">{a.phone}</p>
                      </td>
                      <td className="p-4">{a.city}</td>
                      <td className="p-4"><StatusText status={a.status} /></td>
                      <td className="p-4 flex gap-2">
                        <button type="button" onClick={() => setEditingUser(a)} className="p-1.5 rounded border border-slate-200 text-slate-600 hover:text-[#0866D9]" aria-label="Edit admin">
                          <Edit3 className="w-4 h-4" />
                        </button>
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
            )}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex flex-1 flex-wrap gap-3">
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search users by name, email, or city..."
                className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
              <select
                value={userRoleFilter}
                onChange={(e) => setUserRoleFilter(e.target.value as 'all' | UserRole)}
                className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-[#102B50]"
              >
                <option value="all">All Roles</option>
                <option value="consumer">Consumer</option>
                <option value="installer">Installer</option>
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => setUserModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold shrink-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add User</span>
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            {filteredUsers.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No users match your filter.</div>
            ) : (
              <table className="w-full text-start text-sm min-w-[760px]">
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
                  {filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4">
                        <p className="font-bold text-[#102B50]">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </td>
                      <td className="p-4">
                        {u.role === 'super_admin' ? (
                          <span className="text-xs font-bold uppercase text-[#102B50]">SUPER ADMIN</span>
                        ) : (
                          <select
                            value={u.role}
                            onChange={(e) => updateUserAccount(u.id, { role: e.target.value as UserRole })}
                            className="px-2 py-1 rounded border border-slate-200 text-xs font-semibold text-[#102B50]"
                          >
                            <option value="consumer">Consumer</option>
                            <option value="installer">Installer</option>
                            <option value="admin">Admin</option>
                          </select>
                        )}
                      </td>
                      <td className="p-4">{u.city}</td>
                      <td className="p-4"><StatusText status={u.status} /></td>
                      <td className="p-4 flex gap-2">
                        {u.role !== 'super_admin' && (
                          <>
                            <button type="button" onClick={() => setEditingUser(u)} className="p-1.5 rounded border border-slate-200 text-slate-600 hover:text-[#0866D9]" aria-label="Edit user">
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => toggleUserStatus(u.id)} className="px-3 py-1 rounded border border-slate-200 text-xs font-semibold">
                              {u.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                            <button type="button" onClick={() => deleteUser(u.id)} className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete user">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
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
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#102B50]">Solar Companies &amp; Verification ({companies.length})</h2>
              <p className="text-xs text-slate-500">Verify companies, inspect/approve individual PEC &amp; AEDB documents, or add/remove EPC partners.</p>
            </div>
            <button
              type="button"
              onClick={() => setCompModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Add Company</span>
            </button>
          </div>

          {companies.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No solar companies registered.</div>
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
                      {c.city} · {c.pecLicenseNo} · {c.phone} · {c.completedInstallations} installs (demo)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button type="button" onClick={() => setCompanyVerification(c.id, 'verified')} className="px-3.5 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                      Verify
                    </button>
                    <button type="button" onClick={() => setCompanyVerification(c.id, 'pending')} className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold">
                      Set Pending
                    </button>
                    <button type="button" onClick={() => setCompanyVerification(c.id, 'rejected')} className="px-3.5 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold">
                      Reject
                    </button>
                    <button type="button" onClick={() => deleteCompany(c.id)} className="p-2 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete company">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {c.documents.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-[#0866D9]" />
                      <span>Submitted Documents ({c.documents.length})</span>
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

      {activeTab === 'packages' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#102B50]">All Solar Packages ({packages.length})</h2>
            <button
              type="button"
              onClick={() => setPkgModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Add Package</span>
            </button>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            {packages.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No solar packages in catalog.</div>
            ) : (
              <table className="w-full text-start text-sm min-w-[780px]">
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
                      <td className="p-4">
                        <p className="font-bold text-[#102B50]">{p.title} ({p.capacityKw}kW)</p>
                        <p className="text-xs text-slate-500">{p.panels} · {p.inverter}</p>
                      </td>
                      <td className="p-4 text-slate-600">{p.companyName}</td>
                      <td className="p-4 font-mono-num font-semibold">{formatPkr(p.estimatedPricePkr)}</td>
                      <td className="p-4"><StatusText status={p.approvalStatus} /></td>
                      <td className="p-4 flex flex-wrap gap-1.5">
                        <button type="button" onClick={() => setEditingPkg(p)} className="p-1.5 rounded border border-slate-200 text-slate-600 hover:text-[#0866D9]" aria-label="Edit package">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => setPackageApproval(p.id, 'approved')} className="px-2.5 py-1 rounded bg-[#16A34A] text-white text-xs font-semibold">Approve</button>
                        <button type="button" onClick={() => setPackageApproval(p.id, 'rejected')} className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold">Reject</button>
                        <button type="button" onClick={() => deletePackage(p.id)} className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete package"><Trash2 className="w-3.5 h-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          {bookings.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No installation bookings recorded.</div>
          ) : (
            <table className="w-full text-start text-sm min-w-[880px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Consumer &amp; Package</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Est. Value</th>
                  <th className="p-4">Status &amp; Progress</th>
                  <th className="p-4">Override &amp; Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="p-4 font-mono-num font-bold">{b.id}</td>
                    <td className="p-4">
                      <p className="font-semibold text-[#102B50]">{b.consumerName} ({b.city})</p>
                      <p className="text-xs text-slate-500">{b.packageTitle}</p>
                    </td>
                    <td className="p-4 text-slate-600">{b.companyName}</td>
                    <td className="p-4 font-mono-num">{formatPkr(b.estimatedPricePkr)}</td>
                    <td className="p-4">
                      <StatusText status={b.status} />
                      <p className="text-[11px] font-mono-num text-slate-500 mt-0.5">{b.progressPercent}%</p>
                    </td>
                    <td className="p-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)} className="px-2 py-1 rounded border border-slate-200 text-xs">
                          <option value="pending">Pending</option>
                          <option value="quoted">Quoted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="site_survey">Site Survey</option>
                          <option value="installing">Installing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <button type="button" onClick={() => deleteBooking(b.id)} className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete booking">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={bookingNotesDraft[b.id] ?? b.notes}
                          onChange={(e) => setBookingNotesDraft((p) => ({ ...p, [b.id]: e.target.value }))}
                          placeholder="Override note..."
                          className="w-44 px-2 py-1 rounded border border-slate-200 text-xs"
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
                      <p className="text-sm font-bold text-[#102B50]">{m.id} · {m.serviceType} ({m.systemCapacityKw}kW)</p>
                      <StatusText status={m.status} />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{m.consumerName} · {m.companyName} · {m.city} · Date: {m.preferredDate}</p>
                    <p className="text-sm text-slate-700 mt-1.5">{m.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select value={m.status} onChange={(e) => updateMaintenanceStatus(m.id, e.target.value as MaintenanceStatus)} className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs">
                      <option value="open">Open</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button type="button" onClick={() => deleteMaintenanceRequest(m.id)} className="p-1.5 rounded-lg border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete maintenance request">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={mntNotesDraft[m.id] ?? m.technicianNotes ?? ''}
                    onChange={(e) => setMntNotesDraft((p) => ({ ...p, [m.id]: e.target.value }))}
                    placeholder="Add technician / dispatch notes..."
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
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No complaints recorded.</div>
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
                    <p className="text-xs text-slate-500 mt-0.5">{c.reporterName} ({c.reporterRole}) vs. {c.companyName}</p>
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
                    <button type="button" onClick={() => updateComplaintStatus(c.id, 'resolved', complaintNoteDraft[c.id] ?? c.resolutionNote ?? 'Resolved by Super Admin')} className="px-4 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                      Mark Resolved
                    </button>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={complaintNoteDraft[c.id] ?? c.resolutionNote ?? ''}
                    onChange={(e) => setComplaintNoteDraft((p) => ({ ...p, [c.id]: e.target.value }))}
                    placeholder="Write official Super Admin resolution note..."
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
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">No customer reviews submitted.</div>
          ) : (
            reviews.map((r) => (
              <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#102B50]">{r.companyName} · {r.rating}/5</span>
                    <StatusText status={r.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{r.consumerName} ({r.city}) · {r.packageTitle}</p>
                  <p className="text-sm text-slate-700 mt-1">{r.comment}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button type="button" onClick={() => updateReviewStatus(r.id, 'published')} className="px-3 py-1.5 rounded bg-[#0866D9] text-white text-xs font-semibold">Publish</button>
                  <button type="button" onClick={() => updateReviewStatus(r.id, 'flagged')} className="px-3 py-1.5 rounded border border-amber-300 text-amber-700 text-xs font-semibold">Flag</button>
                  <button type="button" onClick={() => updateReviewStatus(r.id, 'hidden')} className="px-3 py-1.5 rounded border border-slate-200 text-xs font-semibold">Hide</button>
                  <button type="button" onClick={() => deleteReview(r.id)} className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50" aria-label="Delete review"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))
          )}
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">Global Platform Settings</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updatePlatformSettings({
                  platformName: platName,
                  supportPhone: platPhone,
                  supportWhatsapp: platWhatsapp,
                  supportEmail: platEmail,
                  defaultTariffPkrPerUnit: Number(platTariff) || 48,
                  maintenanceAlertBanner: platBanner,
                  netMeteringEnabled: netMeteringOn,
                  autoApproveVerifiedCompanyPackages: autoApprovePkgs,
                });
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Platform Name</label>
                <input type="text" value={platName} onChange={(e) => setPlatName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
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
              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 text-sm text-[#102B50]">
                  <input type="checkbox" checked={netMeteringOn} onChange={(e) => setNetMeteringOn(e.target.checked)} />
                  <span>Display Net Metering estimator &amp; badges across platform</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-[#102B50]">
                  <input type="checkbox" checked={autoApprovePkgs} onChange={(e) => setAutoApprovePkgs(e.target.checked)} />
                  <span>Auto-approve new packages submitted by Verified companies</span>
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button type="submit" className="px-6 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                  Save Global Settings
                </button>
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Demo Data</span>
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-[#0866D9]" />
              <h2 className="text-lg font-bold text-[#102B50]">Broadcast System Notification</h2>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!notifTitle.trim() || !notifMessage.trim()) return;
                broadcastNotification(notifRole, notifTitle.trim(), notifMessage.trim());
                setNotifTitle('');
                setNotifMessage('');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Target Portal</label>
                <select value={notifRole} onChange={(e) => setNotifRole(e.target.value as UserRole | 'all')} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value="all">All Portals (Global)</option>
                  <option value="consumer">Consumer Portal Only</option>
                  <option value="installer">Installer / Solar Companies Only</option>
                  <option value="admin">Admin Operations Only</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Alert Title</label>
                <input type="text" required value={notifTitle} onChange={(e) => setNotifTitle(e.target.value)} placeholder="e.g. NEPRA Net-Metering Advisory" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Message</label>
                <textarea rows={3} required value={notifMessage} onChange={(e) => setNotifMessage(e.target.value)} placeholder="Announcement visible in target portal bell & notifications tab..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
                Send Broadcast Alert
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Create Admin Modal */}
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

      {/* Add User Modal */}
      <Modal open={userModalOpen} onClose={() => setUserModalOpen(false)} title="Create User Account">
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input type="text" required value={newUserName} onChange={(e) => setNewUserName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Role</label>
              <select value={newUserRole} onChange={(e) => setNewUserRole(e.target.value as UserRole)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                <option value="consumer">Consumer</option>
                <option value="installer">Installer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
            <input type="email" required value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
              <input type="text" required value={newUserPhone} onChange={(e) => setNewUserPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <input type="text" required value={newUserCity} onChange={(e) => setNewUserCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setUserModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">Create User</button>
          </div>
        </form>
      </Modal>

      {/* Edit User/Admin Modal */}
      <Modal open={Boolean(editingUser)} onClose={() => setEditingUser(null)} title="Edit User Account">
        {editingUser && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateUserAccount(editingUser.id, {
                name: editingUser.name,
                email: editingUser.email,
                phone: editingUser.phone,
                city: editingUser.city,
                role: editingUser.role,
              });
              setEditingUser(null);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input type="text" required value={editingUser.name} onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
              <input type="email" required value={editingUser.email} onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input type="text" required value={editingUser.phone} onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
                <input type="text" required value={editingUser.city} onChange={(e) => setEditingUser({ ...editingUser, city: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingUser(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">Save Changes</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Add Company Modal */}
      <Modal open={compModalOpen} onClose={() => setCompModalOpen(false)} title="Register Solar Company">
        <form onSubmit={handleCreateCompany} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Company Name</label>
            <input type="text" required value={compName} onChange={(e) => setCompName(e.target.value)} placeholder="e.g. PakGreen Energy Pvt Ltd" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Tagline</label>
            <input type="text" value={compTagline} onChange={(e) => setCompTagline(e.target.value)} placeholder="e.g. Tier-1 Hybrid & Net Metering" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
              <input type="text" required value={compCity} onChange={(e) => setCompCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">PEC License No.</label>
              <input type="text" required value={compPec} onChange={(e) => setCompPec(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
              <input type="text" required value={compPhone} onChange={(e) => setCompPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
              <input type="email" required value={compEmail} onChange={(e) => setCompEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setCompModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">Add &amp; Verify Company</button>
          </div>
        </form>
      </Modal>

      {/* Add Package Modal */}
      <Modal open={pkgModalOpen} onClose={() => setPkgModalOpen(false)} title="Create Solar Package">
        <form onSubmit={handleCreatePackage} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Package Title</label>
            <input type="text" required value={newPkgTitle} onChange={(e) => setNewPkgTitle(e.target.value)} placeholder="e.g. 5kW Premium Hybrid" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Company</label>
              <select value={newPkgCompanyId} onChange={(e) => setNewPkgCompanyId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Price (PKR)</label>
              <input type="number" required value={newPkgPrice} onChange={(e) => setNewPkgPrice(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Capacity</label>
              <select value={newPkgCap} onChange={(e) => setNewPkgCap(Number(e.target.value) as 3 | 5 | 10 | 15)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                <option value={3}>3 kW</option>
                <option value={5}>5 kW</option>
                <option value={10}>10 kW</option>
                <option value={15}>15 kW</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">System Type</label>
              <select value={newPkgType} onChange={(e) => setNewPkgType(e.target.value as 'Hybrid' | 'On-Grid' | 'Off-Grid')} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                <option value="Hybrid">Hybrid</option>
                <option value="On-Grid">On-Grid</option>
                <option value="Off-Grid">Off-Grid</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Panels</label>
            <input type="text" required value={newPkgPanels} onChange={(e) => setNewPkgPanels(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Inverter</label>
            <input type="text" required value={newPkgInverter} onChange={(e) => setNewPkgInverter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Battery</label>
            <input type="text" required value={newPkgBattery} onChange={(e) => setNewPkgBattery(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setPkgModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">Publish Package</button>
          </div>
        </form>
      </Modal>

      {/* Edit Package Modal */}
      <Modal open={Boolean(editingPkg)} onClose={() => setEditingPkg(null)} title="Edit Solar Package">
        {editingPkg && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePackage(editingPkg.id, {
                title: editingPkg.title,
                estimatedPricePkr: editingPkg.estimatedPricePkr,
                panels: editingPkg.panels,
                inverter: editingPkg.inverter,
                battery: editingPkg.battery,
              });
              setEditingPkg(null);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Title</label>
              <input type="text" required value={editingPkg.title} onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Price (PKR)</label>
              <input type="number" required value={editingPkg.estimatedPricePkr} onChange={(e) => setEditingPkg({ ...editingPkg, estimatedPricePkr: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Panels</label>
              <input type="text" required value={editingPkg.panels} onChange={(e) => setEditingPkg({ ...editingPkg, panels: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Inverter</label>
              <input type="text" required value={editingPkg.inverter} onChange={(e) => setEditingPkg({ ...editingPkg, inverter: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingPkg(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">Save Package</button>
            </div>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
}
