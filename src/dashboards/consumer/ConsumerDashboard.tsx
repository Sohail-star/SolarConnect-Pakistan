import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Building2,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  Package,
  Scale,
  ShieldCheck,
  Star,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { DashboardLayout, SidebarNavItem } from '../../layouts/DashboardLayout';
import { useAppStore } from '../../services/appStore';
import { StatCard, StatusText } from '../../components/ui/StatCard';
import { Modal } from '../../components/ui/Modal';
import { formatPkr } from '../../utils/solarCalculator';
import { SolarCalculatorWidget } from '../../components/public/SolarCalculatorWidget';
import { PackageCard } from '../../components/public/PackageCard';
import { BookingModal } from '../../components/public/BookingModal';
import { InstallationBooking, MaintenanceRequest, SolarPackage } from '../../types';

export function ConsumerDashboard() {
  const {
    currentUser,
    updateCurrentProfile,
    packages,
    companies,
    bookings,
    quotations,
    maintenanceRequests,
    warranties,
    reviews,
    complaints,
    notifications,
    compareIds,
    toggleComparePackage,
    addBooking,
    updateBookingStatus,
    rescheduleBooking,
    addQuotationRequest,
    updateQuotationStatus,
    addMaintenanceRequest,
    deleteMaintenanceRequest,
    addComplaint,
    addReview,
    deleteReview,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState<SolarPackage | null>(null);
  const [rescheduleTarget, setRescheduleTarget] = useState<InstallationBooking | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');

  // Forms local state
  const [quoteCompanyId, setQuoteCompanyId] = useState(companies[0]?.id ?? 'comp-1');
  const [quoteCapacity, setQuoteCapacity] = useState<3 | 5 | 10 | 15>(5);
  const [quoteType, setQuoteType] = useState<'Hybrid' | 'On-Grid' | 'Off-Grid'>('Hybrid');
  const [quoteBill, setQuoteBill] = useState('28000');
  const [quoteRoof, setQuoteRoof] = useState('Flat Concrete (RCC)');

  const [mntService, setMntService] =
    useState<MaintenanceRequest['serviceType']>('Panel Cleaning');
  const [mntCompanyId, setMntCompanyId] = useState(companies[0]?.id ?? 'comp-1');
  const [mntKw, setMntKw] = useState('5');
  const [mntDate, setMntDate] = useState('2026-05-10');
  const [mntDesc, setMntDesc] = useState('');

  const [cmpSubject, setCmpSubject] = useState('');
  const [cmpCompanyName, setCmpCompanyName] = useState(companies[0]?.name ?? 'IndusSun Energy');
  const [cmpPriority, setCmpPriority] = useState<'normal' | 'high'>('normal');
  const [cmpDesc, setCmpDesc] = useState('');

  const [revCompanyId, setRevCompanyId] = useState(companies[0]?.id ?? 'comp-1');
  const [revPkgTitle, setRevPkgTitle] = useState('5kW Family Hybrid Pro');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  const [profName, setProfName] = useState(currentUser?.name ?? '');
  const [profPhone, setProfPhone] = useState(currentUser?.phone ?? '');
  const [profCity, setProfCity] = useState(currentUser?.city ?? 'Lahore');
  const [profAddress, setProfAddress] = useState(currentUser?.address ?? '');

  useEffect(() => {
    if (currentUser) {
      setProfName(currentUser.name);
      setProfPhone(currentUser.phone);
      setProfCity(currentUser.city);
      setProfAddress(currentUser.address ?? '');
    }
  }, [currentUser]);

  const consumerId = currentUser?.id ?? 'usr-con-1';
  const myBookings = bookings.filter((b) => b.consumerId === consumerId || b.consumerName === currentUser?.name);
  const myQuotations = quotations.filter((q) => q.consumerId === consumerId || q.consumerName === currentUser?.name);
  const myMaintenance = maintenanceRequests.filter((m) => m.consumerId === consumerId || m.consumerName === currentUser?.name);
  const myWarranties = warranties.filter((w) => w.consumerId === consumerId || consumerId === 'usr-con-1');
  const myComplaints = complaints.filter((c) => c.reporterName === currentUser?.name || c.reporterRole === 'consumer');
  const myNotifications = notifications.filter((n) => n.targetRole === 'consumer' || n.targetRole === 'all');

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'My Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'calculator', label: 'Solar Calculator', icon: <Calculator className="w-4 h-4" /> },
    { id: 'packages', label: 'Browse Packages', icon: <Package className="w-4 h-4" /> },
    { id: 'compare', label: 'Compare Packages', icon: <Scale className="w-4 h-4" />, badge: compareIds.length },
    { id: 'companies', label: 'Find Solar Companies', icon: <Building2 className="w-4 h-4" /> },
    { id: 'book', label: 'Installation Booking', icon: <CalendarCheck2 className="w-4 h-4" /> },
    { id: 'my-bookings', label: 'My Bookings', icon: <ClipboardList className="w-4 h-4" />, badge: myBookings.length },
    { id: 'maintenance', label: 'Maintenance & Repair', icon: <Wrench className="w-4 h-4" /> },
    { id: 'warranty', label: 'Warranty & Service History', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'complaints', label: 'Support & Complaints', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: myNotifications.filter((n) => !n.read).length },
    { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
  ];

  const approvedPackages = packages.filter((p) => p.approvalStatus === 'approved');
  const comparedPackages = packages.filter((p) => compareIds.includes(p.id));

  const handleQuotationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const company = companies.find((c) => c.id === quoteCompanyId) ?? companies[0];
    addQuotationRequest({
      consumerId,
      consumerName: currentUser?.name ?? 'Consumer',
      city: currentUser?.city ?? 'Lahore',
      companyId: company.id,
      companyName: company.name,
      capacityKw: quoteCapacity,
      systemType: quoteType,
      monthlyBillPkr: Number(quoteBill) || 25000,
      roofType: quoteRoof,
    });
  };

  const handleMaintenanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const company = companies.find((c) => c.id === mntCompanyId) ?? companies[0];
    addMaintenanceRequest({
      consumerId,
      consumerName: currentUser?.name ?? 'Consumer',
      city: currentUser?.city ?? 'Lahore',
      companyId: company.id,
      companyName: company.name,
      serviceType: mntService,
      systemCapacityKw: Number(mntKw) || 5,
      description: mntDesc.trim() || `${mntService} requested.`,
      preferredDate: mntDate,
    });
    setMntDesc('');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addComplaint({
      reporterName: currentUser?.name ?? 'Consumer',
      reporterRole: 'consumer',
      subject: cmpSubject.trim(),
      companyName: cmpCompanyName,
      description: cmpDesc.trim(),
      priority: cmpPriority,
    });
    setCmpSubject('');
    setCmpDesc('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const company = companies.find((c) => c.id === revCompanyId) ?? companies[0];
    addReview({
      consumerId,
      consumerName: currentUser?.name ?? 'Consumer',
      city: currentUser?.city ?? 'Lahore',
      companyId: company.id,
      companyName: company.name,
      packageTitle: revPkgTitle,
      rating: revRating,
      comment: revComment.trim(),
    });
    setRevComment('');
  };

  return (
    <DashboardLayout
      portalTitle="Consumer Portal"
      requiredRole="consumer"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard label="My Active Bookings" value={myBookings.length} subtext="Track installation stages" icon={<ClipboardList className="w-5 h-5" />} />
            <StatCard label="Pending Quotations" value={myQuotations.length} subtext="Custom installer offers" icon={<Scale className="w-5 h-5" />} tone="amber" />
            <StatCard label="Maintenance Requests" value={myMaintenance.length} subtext="Cleaning & repair logs" icon={<Wrench className="w-5 h-5" />} tone="green" />
            <StatCard label="Active Warranties" value={myWarranties.length} subtext="Tracked serial records" icon={<ShieldCheck className="w-5 h-5" />} tone="navy" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-[#102B50]">Installation Status</h2>
                <button type="button" onClick={() => setActiveTab('my-bookings')} className="text-xs font-semibold text-[#0866D9] hover:underline">
                  View All Bookings →
                </button>
              </div>
              {myBookings.length === 0 ? (
                <p className="text-sm text-slate-500">No active bookings yet. Browse packages to book your first installation.</p>
              ) : (
                <div className="space-y-4">
                  {myBookings.map((b) => (
                    <div key={b.id} className="p-4 rounded-xl border border-slate-200">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-[#102B50]">{b.packageTitle}</p>
                          <p className="text-xs text-slate-500">
                            {b.id} · {b.companyName} · Survey: {b.preferredDate}
                          </p>
                        </div>
                        <StatusText status={b.status} />
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                          <span>Installation Progress</span>
                          <span className="font-mono-num font-semibold text-[#102B50]">{b.progressPercent}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-[#16A34A] rounded-full" style={{ width: `${b.progressPercent}%` }} />
                        </div>
                        {b.notes && (
                          <p className="mt-2 text-xs text-slate-600">{b.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#102B50]">Pending Quotations</h2>
                <button type="button" onClick={() => setActiveTab('book')} className="text-xs font-semibold text-[#0866D9] hover:underline">
                  Request Quote
                </button>
              </div>
              {myQuotations.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center space-y-2">
                  <p className="text-xs text-slate-500">No quotation requests yet.</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('book')}
                    className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
                  >
                    Request a Quotation
                  </button>
                </div>
              ) : (
                myQuotations.map((q) => (
                  <div key={q.id} className="p-3.5 rounded-xl bg-[#EFF6FF]/60 border border-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#102B50]">
                        {q.capacityKw}kW {q.systemType} · {q.companyName}
                      </p>
                      <StatusText status={q.status} />
                    </div>
                    {q.quotedAmountPkr ? (
                      <p className="mt-1.5 text-sm font-bold text-[#16A34A] font-mono-num">
                        Quote: {formatPkr(q.quotedAmountPkr)}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-slate-500">Awaiting installer pricing response</p>
                    )}
                    {q.installerNotes && (
                      <p className="mt-1 text-xs text-slate-600">{q.installerNotes}</p>
                    )}
                    {q.status === 'sent' && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuotationStatus(q.id, 'accepted')}
                          className="px-3 py-1 rounded-md bg-[#16A34A] text-white text-xs font-semibold"
                        >
                          Accept Quote
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQuotationStatus(q.id, 'declined')}
                          className="px-3 py-1 rounded-md border border-slate-200 bg-white text-xs font-semibold text-slate-600"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                    {q.status === 'accepted' && (
                      <button
                        type="button"
                        onClick={() => {
                          addBooking({
                            consumerId,
                            consumerName: currentUser?.name ?? q.consumerName,
                            consumerPhone: currentUser?.phone ?? '+92 300 0000000',
                            city: currentUser?.city ?? q.city,
                            address: currentUser?.address ?? `${q.city}, Pakistan`,
                            packageId: approvedPackages[0]?.id ?? 'pkg-custom',
                            packageTitle: `${q.capacityKw}kW Custom ${q.systemType}`,
                            capacityKw: q.capacityKw,
                            companyId: q.companyId,
                            companyName: q.companyName,
                            preferredDate: new Date().toISOString().slice(0, 10),
                            estimatedPricePkr: q.quotedAmountPkr || q.capacityKw * 170000,
                            notes: `Booked from accepted quote ${q.id}`,
                          });
                          setActiveTab('my-bookings');
                        }}
                        className="mt-2.5 px-3 py-1.5 rounded-md bg-[#0866D9] text-white text-xs font-semibold"
                      >
                        Book Installation Now
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#102B50]">Recommended Solar Packages</h2>
              <button type="button" onClick={() => setActiveTab('packages')} className="text-xs font-semibold text-[#0866D9] hover:underline">
                Browse All →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {approvedPackages.slice(0, 3).map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onBook={(p) => {
                    setSelectedPkg(p);
                    setBookingModalOpen(true);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'calculator' && <SolarCalculatorWidget />}

      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {approvedPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onBook={(p) => {
                setSelectedPkg(p);
                setBookingModalOpen(true);
              }}
            />
          ))}
        </div>
      )}

      {activeTab === 'compare' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 overflow-x-auto">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">Compare Selected Packages ({comparedPackages.length}/3)</h2>
          {comparedPackages.length === 0 ? (
            <p className="text-sm text-slate-500">Select packages from &quot;Browse Packages&quot; to compare them side by side.</p>
          ) : (
            <table className="w-full text-start text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 text-slate-500 font-medium">Spec</th>
                  {comparedPackages.map((p) => (
                    <th key={p.id} className="py-3 font-bold text-[#102B50]">
                      {p.title}{' '}
                      <button
                        type="button"
                        onClick={() => toggleComparePackage(p.id)}
                        className="ms-2 text-xs font-normal text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 text-slate-500">Price</td>
                  {comparedPackages.map((p) => (
                    <td key={p.id} className="py-3 font-mono-num font-bold text-[#102B50]">
                      {formatPkr(p.estimatedPricePkr)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 text-slate-500">Capacity</td>
                  {comparedPackages.map((p) => (
                    <td key={p.id} className="py-3">{p.capacityKw}kW {p.systemType}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 text-slate-500">Panels</td>
                  {comparedPackages.map((p) => (
                    <td key={p.id} className="py-3">{p.panels}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 text-slate-500">Inverter</td>
                  {comparedPackages.map((p) => (
                    <td key={p.id} className="py-3">{p.inverter}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 text-slate-500">Battery</td>
                  {comparedPackages.map((p) => (
                    <td key={p.id} className="py-3">{p.battery}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {companies.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#102B50]">{c.name}</h3>
                  <StatusText status={c.verificationStatus} />
                </div>
                <p className="text-xs text-slate-500 mt-1">{c.city} · {c.serviceAreas.join(', ')}</p>
                <p className="text-sm text-slate-600 mt-3">{c.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono-num text-slate-500">{c.phone}</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuoteCompanyId(c.id);
                    setActiveTab('book');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0866D9] text-white text-xs font-semibold"
                >
                  Request Quotation
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'book' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-1">Request Custom Quotation</h2>
            <p className="text-xs text-slate-500 mb-4">Ask any solar company for a tailored roof &amp; bill proposal.</p>
            <form onSubmit={handleQuotationSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Select Company</label>
                <select value={quoteCompanyId} onChange={(e) => setQuoteCompanyId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Capacity</label>
                  <select value={quoteCapacity} onChange={(e) => setQuoteCapacity(Number(e.target.value) as 3 | 5 | 10 | 15)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                    <option value={3}>3 kW</option>
                    <option value={5}>5 kW</option>
                    <option value={10}>10 kW</option>
                    <option value={15}>15 kW</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">System Type</label>
                  <select value={quoteType} onChange={(e) => setQuoteType(e.target.value as 'Hybrid' | 'On-Grid' | 'Off-Grid')} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-Grid">On-Grid</option>
                    <option value="Off-Grid">Off-Grid</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Bill (PKR)</label>
                  <input type="number" value={quoteBill} onChange={(e) => setQuoteBill(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Roof Type</label>
                  <input type="text" value={quoteRoof} onChange={(e) => setQuoteRoof(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                </div>
              </div>
              <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Submit Quotation Request
              </button>
            </form>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#102B50] mb-1">Direct Package Installation Booking</h2>
              <p className="text-xs text-slate-500 mb-4">Ready to book a standardized 3kW–15kW turnkey system directly?</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Choose your preferred survey date</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Track mounting, wiring, and green meter progress</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Automatic warranty registration upon completion</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedPkg(approvedPackages[0] ?? null);
                setBookingModalOpen(true);
              }}
              className="mt-6 w-full py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D]"
            >
              Open Installation Booking Form
            </button>
          </div>
        </div>
      )}

      {activeTab === 'my-bookings' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          {myBookings.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#102B50]">No installation bookings found yet.</p>
              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className="px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
              >
                Book Your First Installation
              </button>
            </div>
          ) : (
            <table className="w-full text-start text-sm min-w-[780px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="p-4">Booking ID</th>
                  <th className="p-4">Package &amp; Notes</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Survey Date</th>
                  <th className="p-4">Est. Price</th>
                  <th className="p-4">Progress</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="p-4 font-mono-num font-semibold text-[#102B50]">{b.id}</td>
                    <td className="p-4">
                      <p className="font-medium text-[#102B50]">{b.packageTitle}</p>
                      {b.notes && <p className="text-xs text-slate-500 mt-0.5">{b.notes}</p>}
                    </td>
                    <td className="p-4 text-slate-600">{b.companyName}</td>
                    <td className="p-4 font-mono-num text-slate-600">{b.preferredDate}</td>
                    <td className="p-4 font-mono-num font-semibold">{formatPkr(b.estimatedPricePkr)}</td>
                    <td className="p-4 font-mono-num">{b.progressPercent}%</td>
                    <td className="p-4"><StatusText status={b.status} /></td>
                    <td className="p-4">
                      {(b.status === 'pending' || b.status === 'confirmed') && (
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setRescheduleTarget(b);
                              setRescheduleDate(b.preferredDate);
                            }}
                            className="px-2.5 py-1 rounded border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'cancelled', 0, 'Cancelled by consumer')}
                            className="px-2.5 py-1 rounded border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">Request Maintenance or Repair</h2>
            <form onSubmit={handleMaintenanceSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Service Type</label>
                <select value={mntService} onChange={(e) => setMntService(e.target.value as MaintenanceRequest['serviceType'])} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value="Panel Cleaning">Panel Cleaning</option>
                  <option value="Inverter Repair">Inverter Repair</option>
                  <option value="Battery Inspection">Battery Inspection</option>
                  <option value="Wiring & Earthing Check">Wiring &amp; Earthing Check</option>
                  <option value="Annual Maintenance">Annual Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Company</label>
                <select value={mntCompanyId} onChange={(e) => setMntCompanyId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">System kW</label>
                  <input type="number" value={mntKw} onChange={(e) => setMntKw(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Preferred Date</label>
                  <input type="date" value={mntDate} onChange={(e) => setMntDate(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Notes</label>
                <textarea rows={3} required value={mntDesc} onChange={(e) => setMntDesc(e.target.value)} placeholder="Describe issue or cleaning needs..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold">
                Submit Maintenance Request
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">My Maintenance History</h2>
            <div className="space-y-3">
              {myMaintenance.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">No maintenance requests logged yet. Use the form to schedule panel cleaning or inverter checks.</p>
              ) : (
                myMaintenance.map((m) => (
                  <div key={m.id} className="p-4 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#102B50]">{m.serviceType} · {m.systemCapacityKw}kW</span>
                      <div className="flex items-center gap-2">
                        <StatusText status={m.status} />
                        {m.status === 'open' && (
                          <button
                            type="button"
                            onClick={() => deleteMaintenanceRequest(m.id)}
                            className="text-xs text-red-600 hover:underline font-semibold"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{m.id} · {m.companyName} · Scheduled {m.preferredDate}</p>
                    <p className="text-sm text-slate-700 mt-2">{m.description}</p>
                    {m.technicianNotes && (
                      <p className="text-xs text-[#0866D9] mt-2">Technician Note: {m.technicianNotes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'warranty' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {myWarranties.length === 0 ? (
            <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
              Warranty serial records will appear here once an installation is completed.
            </div>
          ) : (
            myWarranties.map((w) => (
              <div key={w.id} className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#102B50]">{w.packageTitle}</h3>
                  <span className="text-xs font-mono-num text-[#0866D9] font-semibold">{w.serialNumber}</span>
                </div>
                <p className="text-xs text-slate-500">Installed by {w.companyName} on {w.installationDate}</p>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div><span className="text-slate-500">Panel Warranty Until</span><p className="font-mono-num font-bold text-[#102B50]">{w.panelWarrantyUntil}</p></div>
                  <div><span className="text-slate-500">Inverter Warranty Until</span><p className="font-mono-num font-bold text-[#102B50]">{w.inverterWarrantyUntil}</p></div>
                  <div><span className="text-slate-500">Battery Warranty Until</span><p className="font-mono-num font-bold text-[#102B50]">{w.batteryWarrantyUntil}</p></div>
                  <div><span className="text-slate-500">Next Service Due</span><p className="font-mono-num font-bold text-[#16A34A]">{w.nextServiceDue}</p></div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const matchedComp = companies.find((c) => c.name === w.companyName);
                      if (matchedComp) setMntCompanyId(matchedComp.id);
                      setMntService('Annual Maintenance');
                      setMntDesc(`Scheduled warranty check for ${w.packageTitle} (Serial: ${w.serialNumber}).`);
                      setActiveTab('maintenance');
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-[#EFF6FF] text-[#0866D9] text-xs font-semibold hover:bg-[#DBEAFE]"
                  >
                    Book Warranty / Service Visit
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-1">Submit Support Complaint</h2>
            <p className="text-xs text-slate-500 mb-4">Report delays, pricing disputes, or service issues directly to SolarConnect Admin.</p>
            <form onSubmit={handleComplaintSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Subject</label>
                <input type="text" required value={cmpSubject} onChange={(e) => setCmpSubject(e.target.value)} placeholder="e.g. Delayed net-metering application" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Solar Company</label>
                  <select value={cmpCompanyName} onChange={(e) => setCmpCompanyName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                    {companies.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Priority</label>
                  <select value={cmpPriority} onChange={(e) => setCmpPriority(e.target.value as 'normal' | 'high')} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                    <option value="normal">Normal</option>
                    <option value="high">High (Urgent)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Details</label>
                <textarea rows={3} required value={cmpDesc} onChange={(e) => setCmpDesc(e.target.value)} placeholder="Share booking ID and issue details..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Submit Complaint
              </button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {myComplaints.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No support complaints submitted yet.
              </div>
            ) : (
              myComplaints.map((c) => (
                <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#102B50]">{c.id} · {c.subject}</span>
                    <StatusText status={c.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{c.companyName} · {c.createdAt}</p>
                  <p className="text-sm text-slate-700 mt-2">{c.description}</p>
                  {c.resolutionNote && (
                    <p className="mt-2 text-xs font-medium text-[#16A34A]">Resolution: {c.resolutionNote}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-[#102B50] mb-4">Submit a Review</h2>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Solar Company</label>
                <select value={revCompanyId} onChange={(e) => setRevCompanyId(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Package Installed</label>
                <input type="text" value={revPkgTitle} onChange={(e) => setRevPkgTitle(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Rating (1–5)</label>
                <select value={revRating} onChange={(e) => setRevRating(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Good</option>
                  <option value={3}>3 Stars — Average</option>
                  <option value={2}>2 Stars — Needs Improvement</option>
                  <option value={1}>1 Star — Poor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Your Review</label>
                <textarea rows={3} required value={revComment} onChange={(e) => setRevComment(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Publish Review
              </button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {reviews.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No reviews published yet. Submit the first review on the left.
              </div>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#102B50]">{r.companyName}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono-num text-amber-600 font-semibold">{r.rating} / 5 Stars</span>
                      {r.consumerId === consumerId && (
                        <button
                          type="button"
                          onClick={() => deleteReview(r.id)}
                          className="p-1 rounded text-red-600 hover:bg-red-50"
                          aria-label="Delete my review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{r.consumerName} · {r.packageTitle}</p>
                  <p className="text-sm text-slate-700 mt-2">{r.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="space-y-3">
          {myNotifications.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => markAllNotificationsRead('consumer')}
                className="text-xs font-semibold text-[#0866D9] hover:underline"
              >
                Mark all as read
              </button>
            </div>
          )}
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
            {myNotifications.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                You have no notifications right now.
              </div>
            ) : (
              myNotifications.map((n) => (
                <div key={n.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#102B50]">{n.title}</p>
                    <p className="text-xs text-slate-600 mt-1">{n.message}</p>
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

      {activeTab === 'profile' && (
        <div className="max-w-xl bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-[#102B50] mb-4">My Profile Settings</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCurrentProfile({ name: profName, phone: profPhone, city: profCity, address: profAddress });
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
              <input type="text" value={profName} onChange={(e) => setProfName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Phone</label>
                <input type="text" value={profPhone} onChange={(e) => setProfPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">City</label>
                <input type="text" value={profCity} onChange={(e) => setProfCity(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Home Address</label>
              <input type="text" value={profAddress} onChange={(e) => setProfAddress(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
              Save Profile
            </button>
          </form>
        </div>
      )}

      {/* Reschedule Booking Modal */}
      <Modal
        open={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title="Reschedule Site Survey Date"
        subtitle={rescheduleTarget?.packageTitle}
      >
        {rescheduleTarget && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              rescheduleBooking(rescheduleTarget.id, rescheduleDate);
              setRescheduleTarget(null);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">New Preferred Date</label>
              <input
                type="date"
                required
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRescheduleTarget(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-lg bg-[#0866D9] text-white text-sm font-semibold">
                Confirm Date
              </button>
            </div>
          </form>
        )}
      </Modal>

      <BookingModal open={bookingModalOpen} onClose={() => setBookingModalOpen(false)} initialPackage={selectedPkg} />
    </DashboardLayout>
  );
}
