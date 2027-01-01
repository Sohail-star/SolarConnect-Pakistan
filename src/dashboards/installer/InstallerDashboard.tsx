import React, { useEffect, useState } from 'react';
import {
  Bell,
  Building2,
  CalendarCheck2,
  Edit3,
  FileBadge,
  LayoutDashboard,
  MessageSquare,
  Package,
  Plus,
  PlusCircle,
  Send,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  Wrench,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { useAppStore } from '../../services/appStore';
import { StatCard, StatusText } from '../../components/ui/StatCard';
import { Modal } from '../../components/ui/Modal';
import { formatPkr } from '../../utils/solarCalculator';
import { BookingStatus, MaintenanceStatus, SolarPackage } from '../../types';

export function InstallerDashboard() {
  const {
    currentUser,
    companies,
    packages,
    inquiries,
    quotations,
    bookings,
    maintenanceRequests,
    warranties,
    reviews,
    notifications,
    updateCompanyProfile,
    addCompanyDocument,
    deleteCompanyDocument,
    addPackage,
    updatePackage,
    deletePackage,
    updateInquiryStatus,
    addQuotationRequest,
    sendQuotationResponse,
    addBooking,
    updateBookingStatus,
    updateMaintenanceStatus,
    addWarrantyRecord,
    updateWarrantyRecord,
    markNotificationRead,
    markAllNotificationsRead,
    showToast,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');

  const company =
    companies.find((c) => c.id === currentUser?.companyId) ?? companies[0];

  const myPackages = packages.filter((p) => p.companyId === company.id);
  const myInquiries = inquiries.filter((i) => i.companyId === company.id);
  const myQuotations = quotations.filter((q) => q.companyId === company.id);
  const myBookings = bookings.filter((b) => b.companyId === company.id);
  const myMaintenance = maintenanceRequests.filter((m) => m.companyId === company.id);
  const myWarranties = warranties.filter((w) => w.companyName === company.name);
  const myReviews = reviews.filter((r) => r.companyId === company.id);
  const myNotifications = notifications.filter(
    (n) => n.targetRole === 'installer' || n.targetRole === 'all'
  );

  // Full Company profile form
  const [compName, setCompName] = useState(company.name);
  const [compTagline, setCompTagline] = useState(company.tagline);
  const [compCity, setCompCity] = useState(company.city);
  const [compAreas, setCompAreas] = useState(company.serviceAreas.join(', '));
  const [compPec, setCompPec] = useState(company.pecLicenseNo);
  const [compPhone, setCompPhone] = useState(company.phone);
  const [compWhatsapp, setCompWhatsapp] = useState(company.whatsapp);
  const [compEmail, setCompEmail] = useState(company.email);
  const [compAddress, setCompAddress] = useState(company.address);
  const [compDesc, setCompDesc] = useState(company.description);

  useEffect(() => {
    setCompName(company.name);
    setCompTagline(company.tagline);
    setCompCity(company.city);
    setCompAreas(company.serviceAreas.join(', '));
    setCompPec(company.pecLicenseNo);
    setCompPhone(company.phone);
    setCompWhatsapp(company.whatsapp);
    setCompEmail(company.email);
    setCompAddress(company.address);
    setCompDesc(company.description);
  }, [company.id]);

  // Upload document form
  const [docName, setDocName] = useState('');
  const [docType, setDocType] = useState('PEC License');

  // Add / Edit package form
  const [pkgTitle, setPkgTitle] = useState('');
  const [pkgCap, setPkgCap] = useState<3 | 5 | 10 | 15>(5);
  const [pkgType, setPkgType] = useState<'Hybrid' | 'On-Grid' | 'Off-Grid'>('Hybrid');
  const [pkgPanels, setPkgPanels] = useState('9 × Longi Hi-MO 6 (585W)');
  const [pkgInverter, setPkgInverter] = useState('Inverex Nitrox 6kW Dual MPPT');
  const [pkgBattery, setPkgBattery] = useState('1 × 5.12kWh LiFePO4 Lithium');
  const [pkgPrice, setPkgPrice] = useState('875000');
  const [pkgWarranty, setPkgWarranty] = useState('25 Yr Panel · 5 Yr Inverter');
  const [editingPkg, setEditingPkg] = useState<SolarPackage | null>(null);

  // Send quotation modal
  const [quoteModalId, setQuoteModalId] = useState<string | null>(null);
  const [quoteAmount, setQuoteAmount] = useState('1450000');
  const [quoteNotes, setQuoteNotes] = useState('');

  // Booking progress & notes drafts
  const [bookingNotesDraft, setBookingNotesDraft] = useState<Record<string, string>>({});
  const [bookingProgressDraft, setBookingProgressDraft] = useState<Record<string, number>>({});

  // Maintenance technician notes drafts
  const [mntNotesDraft, setMntNotesDraft] = useState<Record<string, string>>({});

  // Register Warranty modal
  const [warModalOpen, setWarModalOpen] = useState(false);
  const [warConsumerId, setWarConsumerId] = useState('usr-con-1');
  const [warPkgTitle, setWarPkgTitle] = useState('');
  const [warSerial, setWarSerial] = useState('');
  const [warNextService, setWarNextService] = useState('2026-10-15');

  // Portal settings
  const [whatsappLeads, setWhatsappLeads] = useState(true);
  const [weekendSurveys, setWeekendSurveys] = useState(true);
  const [autoWarrantyReminder, setAutoWarrantyReminder] = useState(true);

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'profile', label: 'Company Profile', icon: <Building2 className="w-4 h-4" /> },
    { id: 'documents', label: 'Verification Documents', icon: <FileBadge className="w-4 h-4" /> },
    { id: 'packages', label: 'My Packages', icon: <Package className="w-4 h-4" />, badge: myPackages.length },
    { id: 'add-package', label: 'Add New Package', icon: <PlusCircle className="w-4 h-4" /> },
    { id: 'inquiries', label: 'Customer Inquiries', icon: <MessageSquare className="w-4 h-4" />, badge: myInquiries.filter((i) => i.status === 'new').length },
    { id: 'quotations', label: 'Quotation Requests', icon: <Send className="w-4 h-4" />, badge: myQuotations.filter((q) => q.status === 'requested').length },
    { id: 'bookings', label: 'Installation Bookings', icon: <CalendarCheck2 className="w-4 h-4" />, badge: myBookings.length },
    { id: 'maintenance', label: 'Maintenance Requests', icon: <Wrench className="w-4 h-4" />, badge: myMaintenance.filter((m) => m.status !== 'resolved').length },
    { id: 'warranty', label: 'Warranty Management', icon: <ShieldCheck className="w-4 h-4" />, badge: myWarranties.length },
    { id: 'reviews', label: 'Customer Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: myNotifications.filter((n) => !n.read).length },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const chartData = [
    { month: 'Jan', inquiries: 14, installs: 8 },
    { month: 'Feb', inquiries: 19, installs: 11 },
    { month: 'Mar', inquiries: 26, installs: 15 },
    { month: 'Apr', inquiries: 31, installs: 19 },
  ];

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    addPackage({
      title: pkgTitle.trim(),
      capacityKw: pkgCap,
      systemType: pkgType,
      panels: pkgPanels.trim(),
      panelCount: pkgCap === 3 ? 6 : pkgCap === 5 ? 9 : pkgCap === 10 ? 18 : 26,
      inverter: pkgInverter.trim(),
      battery: pkgBattery.trim(),
      estimatedPricePkr: Number(pkgPrice) || 850000,
      monthlyEstGenerationKwh: pkgCap * 125,
      warrantyYears: pkgWarranty.trim() || '25 Yr Panel · 5 Yr Inverter',
      companyId: company.id,
      companyName: company.name,
      approvalStatus: 'pending',
      specifications: {
        roofSpaceSqFt: pkgCap * 72,
        installationDays: '2–3 Days',
        netMeteringIncluded: pkgCap >= 5,
        structureType: '14-Gauge Galvanized L2',
        monitoringApp: true,
        idealFor: `Pakistani homes & offices requiring ${pkgCap}kW solar output`,
      },
    });
    setPkgTitle('');
    setActiveTab('packages');
  };

  const handleRegisterWarranty = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    const year = new Date().getFullYear();
    addWarrantyRecord({
      consumerId: warConsumerId,
      packageTitle: warPkgTitle.trim() || '5kW Hybrid System',
      companyName: company.name,
      installationDate: today,
      panelWarrantyUntil: `${year + 25}-${today.slice(5)}`,
      inverterWarrantyUntil: `${year + 5}-${today.slice(5)}`,
      batteryWarrantyUntil: `${year + 5}-${today.slice(5)}`,
      serialNumber: warSerial.trim() || `INV-${year}-${Math.floor(1000 + Math.random() * 8999)}`,
      lastServiceDate: today,
      nextServiceDue: warNextService,
    });
    setWarModalOpen(false);
    setWarPkgTitle('');
    setWarSerial('');
  };

  return (
    <DashboardLayout
      portalTitle={`Installer Portal · ${company.name}`}
      requiredRole="installer"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Packages" value={myPackages.length} subtext="Published & pending" icon={<Package className="w-5 h-5" />} />
            <StatCard label="New Inquiries" value={myInquiries.filter((i) => i.status === 'new').length} subtext={`${myQuotations.filter((q) => q.status === 'requested').length} pending quotes`} icon={<MessageSquare className="w-5 h-5" />} tone="amber" />
            <StatCard label="Confirmed & Active Bookings" value={myBookings.length} subtext="Site survey to commissioning" icon={<CalendarCheck2 className="w-5 h-5" />} tone="green" />
            <StatCard label="Customer Rating" value={`${company.rating.toFixed(1)} / 5`} subtext={`${company.reviewCount} demo reviews`} icon={<Star className="w-5 h-5" />} tone="navy" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 min-w-0 bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="text-base font-bold text-[#102B50] mb-4">Inquiries vs. Completed Installations (Demo)</h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip />
                    <Bar dataKey="inquiries" name="Customer Inquiries" fill="#0866D9" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="installs" name="Installations" fill="#16A34A" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h2 className="text-base font-bold text-[#102B50]">Active Maintenance &amp; Bookings</h2>
              {myMaintenance.length === 0 && myBookings.length === 0 ? (
                <p className="text-xs text-slate-500">No active maintenance or installation tasks yet.</p>
              ) : (
                <>
                  {myMaintenance.map((m) => (
                    <div key={m.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#102B50] truncate">{m.serviceType} · {m.consumerName}</p>
                        <p className="text-[11px] text-slate-500">{m.city} · {m.preferredDate}</p>
                      </div>
                      <StatusText status={m.status} />
                    </div>
                  ))}
                  {myBookings.slice(0, 2).map((b) => (
                    <div key={b.id} className="p-3.5 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#102B50] truncate">{b.packageTitle} · {b.consumerName}</p>
                        <p className="text-[11px] text-slate-500">{b.id} · {b.progressPercent}% complete</p>
                      </div>
                      <StatusText status={b.status} />
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="max-w-2xl bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#102B50]">Company Profile &amp; Credentials</h2>
            <StatusText status={company.verificationStatus} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCompanyProfile(company.id, {
                name: compName.trim() || company.name,
                tagline: compTagline.trim(),
                city: compCity.trim() || company.city,
                serviceAreas: compAreas
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
                pecLicenseNo: compPec.trim(),
                phone: compPhone.trim(),
                whatsapp: compWhatsapp.trim(),
                email: compEmail.trim(),
                address: compAddress.trim(),
                description: compDesc.trim(),
              });
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Company Name</label>
                <input type="text" required value={compName} onChange={(e) => setCompName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">PEC License Number</label>
                <input type="text" value={compPec} onChange={(e) => setCompPec(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Company Tagline</label>
              <input type="text" value={compTagline} onChange={(e) => setCompTagline(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Headquarters City</label>
                <input type="text" value={compCity} onChange={(e) => setCompCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Service Cities (comma-separated)</label>
                <input type="text" value={compAreas} onChange={(e) => setCompAreas(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Office Phone</label>
                <input type="text" value={compPhone} onChange={(e) => setCompPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">WhatsApp</label>
                <input type="text" value={compWhatsapp} onChange={(e) => setCompWhatsapp(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Support Email</label>
                <input type="email" value={compEmail} onChange={(e) => setCompEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Office Address</label>
              <input type="text" value={compAddress} onChange={(e) => setCompAddress(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Company Overview</label>
              <textarea rows={3} value={compDesc} onChange={(e) => setCompDesc(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
              Save Company Profile
            </button>
          </form>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">Upload Verification Document (Demo)</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!docName.trim()) return;
                addCompanyDocument(company.id, docName.trim(), docType);
                setDocName('');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. PEC Renewal Certificate 2026"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Document Category</label>
                <select value={docType} onChange={(e) => setDocType(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option>PEC License</option>
                  <option>AEDB Cert</option>
                  <option>DISCO Vendor</option>
                  <option>SECP</option>
                </select>
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Upload Demo Record
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">Submitted Verification Records</h2>
            <div className="space-y-3">
              {company.documents.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">No verification documents uploaded yet. Upload your PEC or AEDB license record on the left.</p>
              ) : (
                company.documents.map((d) => (
                  <div key={d.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#102B50]">{d.name}</p>
                      <p className="text-xs text-slate-500">{d.type} · Uploaded {d.uploadedAt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <StatusText status={d.status} />
                      {d.status !== 'verified' && (
                        <button
                          type="button"
                          onClick={() => deleteCompanyDocument(company.id, d.id)}
                          className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50"
                          aria-label="Remove document"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'packages' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-[#102B50]">My Solar Packages ({myPackages.length})</h2>
            <button type="button" onClick={() => setActiveTab('add-package')} className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
              + Add New Package
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
            {myPackages.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-[#102B50]">No packages created yet.</p>
                <button type="button" onClick={() => setActiveTab('add-package')} className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold">
                  Create Your First Package
                </button>
              </div>
            ) : (
              <table className="w-full text-start text-sm min-w-[700px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <tr>
                    <th className="p-4">Package</th>
                    <th className="p-4">Capacity</th>
                    <th className="p-4">Panels &amp; Inverter</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Approval</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myPackages.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 font-bold text-[#102B50]">{p.title}</td>
                      <td className="p-4 font-mono-num">{p.capacityKw}kW {p.systemType}</td>
                      <td className="p-4 text-xs text-slate-600">{p.panels}<br />{p.inverter}</td>
                      <td className="p-4 font-mono-num font-bold">{formatPkr(p.estimatedPricePkr)}</td>
                      <td className="p-4"><StatusText status={p.approvalStatus} /></td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingPkg(p)}
                            className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:text-[#0866D9]"
                            aria-label="Edit package"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePackage(p.id)}
                            className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:text-red-600"
                            aria-label="Delete package"
                          >
                            <Trash2 className="w-4 h-4" />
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

      {activeTab === 'add-package' && (
        <div className="max-w-2xl bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">Add New Solar Package</h2>
          <form onSubmit={handleAddPackage} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Package Title</label>
              <input type="text" required value={pkgTitle} onChange={(e) => setPkgTitle(e.target.value)} placeholder="e.g. 5kW Monsoon Hybrid Saver" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Capacity</label>
                <select value={pkgCap} onChange={(e) => setPkgCap(Number(e.target.value) as 3 | 5 | 10 | 15)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value={3}>3 kW</option>
                  <option value={5}>5 kW</option>
                  <option value={10}>10 kW</option>
                  <option value={15}>15 kW</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">System Type</label>
                <select value={pkgType} onChange={(e) => setPkgType(e.target.value as 'Hybrid' | 'On-Grid' | 'Off-Grid')} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-Grid">On-Grid</option>
                  <option value="Off-Grid">Off-Grid</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Est. Price (PKR)</label>
                <input type="number" required value={pkgPrice} onChange={(e) => setPkgPrice(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Solar Panels</label>
              <input type="text" required value={pkgPanels} onChange={(e) => setPkgPanels(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Inverter</label>
              <input type="text" required value={pkgInverter} onChange={(e) => setPkgInverter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Battery</label>
                <input type="text" required value={pkgBattery} onChange={(e) => setPkgBattery(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Warranty Coverage</label>
                <input type="text" required value={pkgWarranty} onChange={(e) => setPkgWarranty(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <button type="submit" className="px-6 py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
              Publish Package for Approval
            </button>
          </form>
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          {myInquiries.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No customer inquiries received yet.
            </div>
          ) : (
            myInquiries.map((inq) => (
              <div key={inq.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#102B50]">{inq.consumerName}</span>
                    <StatusText status={inq.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {inq.city} · {inq.consumerPhone} · Avg Bill: {formatPkr(inq.monthlyBillPkr)}
                  </p>
                  <p className="text-sm text-slate-700 mt-2">{inq.message}</p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button type="button" onClick={() => updateInquiryStatus(inq.id, 'replied')} className="px-3.5 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold">
                    Mark Replied
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateInquiryStatus(inq.id, 'converted');
                      addQuotationRequest({
                        consumerId: 'usr-con-1',
                        consumerName: inq.consumerName,
                        city: inq.city,
                        companyId: company.id,
                        companyName: company.name,
                        capacityKw: 5,
                        systemType: 'Hybrid',
                        monthlyBillPkr: inq.monthlyBillPkr,
                        roofType: 'Flat Concrete (RCC)',
                      });
                      setActiveTab('quotations');
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                  >
                    Create Quotation
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'quotations' && (
        <div className="space-y-4">
          {myQuotations.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No quotation requests assigned to your company yet.
            </div>
          ) : (
            myQuotations.map((q) => (
              <div key={q.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#102B50]">
                      {q.consumerName} · {q.capacityKw}kW {q.systemType}
                    </span>
                    <StatusText status={q.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {q.city} · Roof: {q.roofType} · Bill: {formatPkr(q.monthlyBillPkr)}
                  </p>
                  {q.quotedAmountPkr && (
                    <p className="text-sm font-bold text-[#16A34A] font-mono-num mt-1.5">
                      Quoted: {formatPkr(q.quotedAmountPkr)}
                    </p>
                  )}
                  {q.installerNotes && (
                    <p className="text-xs text-slate-600 mt-1">{q.installerNotes}</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteModalId(q.id);
                      setQuoteAmount(String(q.quotedAmountPkr || q.capacityKw * 170000));
                      setQuoteNotes(q.installerNotes || '');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
                  >
                    {q.quotedAmountPkr ? 'Update Quote' : 'Send Quotation'}
                  </button>
                  {q.status === 'accepted' && (
                    <button
                      type="button"
                      onClick={() => {
                        addBooking({
                          consumerId: q.consumerId,
                          consumerName: q.consumerName,
                          consumerPhone: '+92 300 0000000',
                          city: q.city,
                          address: `${q.city}, Pakistan`,
                          packageId: myPackages[0]?.id ?? 'pkg-custom',
                          packageTitle: `${q.capacityKw}kW Custom ${q.systemType}`,
                          capacityKw: q.capacityKw,
                          companyId: company.id,
                          companyName: company.name,
                          preferredDate: new Date().toISOString().slice(0, 10),
                          estimatedPricePkr: q.quotedAmountPkr || q.capacityKw * 170000,
                          notes: `Converted from accepted quote ${q.id}`,
                        });
                        setActiveTab('bookings');
                      }}
                      className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                    >
                      Convert to Booking
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {myBookings.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No installation bookings assigned to your company yet.
            </div>
          ) : (
            myBookings.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#102B50]">{b.id} · {b.packageTitle}</p>
                    <p className="text-xs text-slate-500">{b.consumerName} ({b.consumerPhone}) · {b.address} · Date: {b.preferredDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusText status={b.status} />
                    <span className="text-xs font-mono-num font-bold text-[#102B50]">{b.progressPercent}%</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  <span className="text-xs text-slate-500 me-2">Stage:</span>
                  {(
                    [
                      { st: 'confirmed', pct: 25, label: 'Confirm' },
                      { st: 'site_survey', pct: 40, label: 'Site Survey' },
                      { st: 'installing', pct: 75, label: 'Installing' },
                      { st: 'completed', pct: 100, label: 'Complete' },
                      { st: 'cancelled', pct: 0, label: 'Reject' },
                    ] as { st: BookingStatus; pct: number; label: string }[]
                  ).map((step) => (
                    <button
                      key={step.st}
                      type="button"
                      onClick={() => updateBookingStatus(b.id, step.st, step.pct)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        b.status === step.st
                          ? 'bg-[#0866D9] text-white border-[#0866D9]'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                  {b.status === 'completed' && (
                    <button
                      type="button"
                      onClick={() => {
                        setWarConsumerId(b.consumerId);
                        setWarPkgTitle(b.packageTitle);
                        setWarSerial(`INV-PK-${Math.floor(10000 + Math.random() * 89999)}`);
                        setWarModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                    >
                      + Issue Warranty
                    </button>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-slate-500 whitespace-nowrap">Progress %:</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={bookingProgressDraft[b.id] ?? b.progressPercent}
                      onChange={(e) => setBookingProgressDraft((p) => ({ ...p, [b.id]: Math.min(100, Math.max(0, Number(e.target.value) || 0)) }))}
                      className="w-16 px-2 py-1 rounded border border-slate-200 text-xs font-mono-num"
                    />
                  </div>
                  <input
                    type="text"
                    value={bookingNotesDraft[b.id] ?? b.notes}
                    onChange={(e) => setBookingNotesDraft((p) => ({ ...p, [b.id]: e.target.value }))}
                    placeholder="Site engineer / green meter update note..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateBookingStatus(
                        b.id,
                        b.status,
                        bookingProgressDraft[b.id] ?? b.progressPercent,
                        bookingNotesDraft[b.id] ?? b.notes
                      )
                    }
                    className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold shrink-0"
                  >
                    Save Progress &amp; Note
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="space-y-4">
          {myMaintenance.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No maintenance requests assigned yet.
            </div>
          ) : (
            myMaintenance.map((m) => (
              <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#102B50]">{m.serviceType} · {m.systemCapacityKw}kW</span>
                      <StatusText status={m.status} />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{m.consumerName} · {m.city} · Date: {m.preferredDate}</p>
                    <p className="text-sm text-slate-700 mt-2">{m.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {(['scheduled', 'in_progress', 'resolved'] as MaintenanceStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          updateMaintenanceStatus(
                            m.id,
                            st,
                            mntNotesDraft[m.id] ?? m.technicianNotes ?? (st === 'resolved' ? 'Completed on-site check and handover.' : undefined)
                          )
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          m.status === st
                            ? 'bg-[#16A34A] text-white border-[#16A34A]'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={mntNotesDraft[m.id] ?? m.technicianNotes ?? ''}
                    onChange={(e) => setMntNotesDraft((p) => ({ ...p, [m.id]: e.target.value }))}
                    placeholder="Technician visit / spare-part note for customer..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => updateMaintenanceStatus(m.id, m.status, mntNotesDraft[m.id] ?? m.technicianNotes ?? '')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold shrink-0"
                  >
                    Save Tech Note
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'warranty' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#102B50]">Company Warranty Records ({myWarranties.length})</h2>
            <button
              type="button"
              onClick={() => setWarModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Register Warranty</span>
            </button>
          </div>
          {myWarranties.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No warranty serial records issued by {company.name} yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myWarranties.map((w) => (
                <div key={w.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#102B50]">{w.packageTitle}</p>
                    <span className="text-xs font-mono-num text-[#0866D9] font-semibold">{w.serialNumber}</span>
                  </div>
                  <p className="text-xs text-slate-500">Installed: {w.installationDate} · Last Service: {w.lastServiceDate}</p>
                  <p className="text-xs text-slate-600">
                    Panel Until: <strong>{w.panelWarrantyUntil}</strong> · Inverter Until: <strong>{w.inverterWarrantyUntil}</strong>
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span>Next Service Due: <strong className="font-mono-num text-[#16A34A]">{w.nextServiceDue}</strong></span>
                    <button
                      type="button"
                      onClick={() => {
                        const today = new Date().toISOString().slice(0, 10);
                        updateWarrantyRecord(w.id, { lastServiceDate: today });
                      }}
                      className="px-3 py-1 rounded border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                    >
                      Log Service Today
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {myReviews.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              No customer reviews published for your company yet.
            </div>
          ) : (
            myReviews.map((r) => (
              <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex justify-between">
                  <span className="text-sm font-bold text-[#102B50]">{r.consumerName} ({r.city})</span>
                  <span className="text-xs font-mono-num text-amber-600 font-bold">{r.rating} / 5</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{r.packageTitle} · {r.createdAt}</p>
                <p className="text-sm text-slate-700 mt-2">{r.comment}</p>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="space-y-3">
          {myNotifications.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => markAllNotificationsRead('installer')}
                className="text-xs font-semibold text-[#0866D9] hover:underline"
              >
                Mark all as read
              </button>
            </div>
          )}
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
            {myNotifications.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No notifications for your company yet.</div>
            ) : (
              myNotifications.map((n) => (
                <div key={n.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#102B50]">{n.title}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                    <p className="text-[11px] text-slate-400 mt-1">{n.createdAt}</p>
                  </div>
                  {!n.read && (
                    <button type="button" onClick={() => markNotificationRead(n.id)} className="text-xs font-semibold text-[#0866D9] hover:underline shrink-0">
                      Mark read
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-lg bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#102B50]">Installer Portal Settings</h2>
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>Auto-receive WhatsApp alerts for new city leads</span>
            <input
              type="checkbox"
              checked={whatsappLeads}
              onChange={(e) => {
                setWhatsappLeads(e.target.checked);
                showToast('Lead notification preference saved.');
              }}
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>Enable weekend site survey scheduling</span>
            <input
              type="checkbox"
              checked={weekendSurveys}
              onChange={(e) => {
                setWeekendSurveys(e.target.checked);
                showToast('Survey schedule preference saved.');
              }}
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>Send 6-month preventive cleaning reminders</span>
            <input
              type="checkbox"
              checked={autoWarrantyReminder}
              onChange={(e) => {
                setAutoWarrantyReminder(e.target.checked);
                showToast('Maintenance reminder preference saved.');
              }}
            />
          </label>
        </div>
      )}

      {/* Edit Package Modal */}
      <Modal open={Boolean(editingPkg)} onClose={() => setEditingPkg(null)} title="Edit Solar Package">
        {editingPkg && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePackage(editingPkg.id, {
                title: editingPkg.title,
                capacityKw: editingPkg.capacityKw,
                systemType: editingPkg.systemType,
                estimatedPricePkr: editingPkg.estimatedPricePkr,
                panels: editingPkg.panels,
                inverter: editingPkg.inverter,
                battery: editingPkg.battery,
                warrantyYears: editingPkg.warrantyYears,
              });
              setEditingPkg(null);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Package Title</label>
              <input
                type="text"
                required
                value={editingPkg.title}
                onChange={(e) => setEditingPkg({ ...editingPkg, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Capacity</label>
                <select value={editingPkg.capacityKw} onChange={(e) => setEditingPkg({ ...editingPkg, capacityKw: Number(e.target.value) as 3 | 5 | 10 | 15 })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value={3}>3 kW</option>
                  <option value={5}>5 kW</option>
                  <option value={10}>10 kW</option>
                  <option value={15}>15 kW</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
                <select value={editingPkg.systemType} onChange={(e) => setEditingPkg({ ...editingPkg, systemType: e.target.value as SolarPackage['systemType'] })} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-Grid">On-Grid</option>
                  <option value="Off-Grid">Off-Grid</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Price (PKR)</label>
                <input
                  type="number"
                  required
                  value={editingPkg.estimatedPricePkr}
                  onChange={(e) => setEditingPkg({ ...editingPkg, estimatedPricePkr: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Solar Panels</label>
              <input
                type="text"
                required
                value={editingPkg.panels}
                onChange={(e) => setEditingPkg({ ...editingPkg, panels: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Inverter</label>
              <input
                type="text"
                required
                value={editingPkg.inverter}
                onChange={(e) => setEditingPkg({ ...editingPkg, inverter: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Battery</label>
                <input
                  type="text"
                  required
                  value={editingPkg.battery}
                  onChange={(e) => setEditingPkg({ ...editingPkg, battery: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Warranty</label>
                <input
                  type="text"
                  required
                  value={editingPkg.warrantyYears}
                  onChange={(e) => setEditingPkg({ ...editingPkg, warrantyYears: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingPkg(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Save Changes
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Send Quotation Modal */}
      <Modal open={Boolean(quoteModalId)} onClose={() => setQuoteModalId(null)} title="Send Custom Quotation">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!quoteModalId) return;
            sendQuotationResponse(quoteModalId, Number(quoteAmount) || 1400000, quoteNotes);
            setQuoteModalId(null);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Quoted Turnkey Price (PKR)</label>
            <input
              type="number"
              required
              value={quoteAmount}
              onChange={(e) => setQuoteAmount(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Scope &amp; Warranty Notes</label>
            <textarea
              rows={3}
              required
              value={quoteNotes}
              onChange={(e) => setQuoteNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setQuoteModalId(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
              Send Quotation
            </button>
          </div>
        </form>
      </Modal>

      {/* Register Warranty Modal */}
      <Modal open={warModalOpen} onClose={() => setWarModalOpen(false)} title="Issue Digital Warranty Record">
        <form onSubmit={handleRegisterWarranty} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Installed Package</label>
            <input type="text" required value={warPkgTitle} onChange={(e) => setWarPkgTitle(e.target.value)} placeholder="e.g. 5kW Family Hybrid Pro" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Inverter / System Serial No.</label>
              <input type="text" required value={warSerial} onChange={(e) => setWarSerial(e.target.value)} placeholder="INV-2026-88412" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Next Service Due</label>
              <input type="date" required value={warNextService} onChange={(e) => setWarNextService(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setWarModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">Issue Warranty</button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
