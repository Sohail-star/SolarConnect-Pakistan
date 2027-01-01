import React, { createContext, useContext, useState } from 'react';
import {
  ApprovalStatus,
  BookingStatus,
  ComplaintItem,
  ComplaintStatus,
  CustomerInquiry,
  InstallationBooking,
  Language,
  MaintenanceRequest,
  MaintenanceStatus,
  NotificationItem,
  PlatformSettings,
  QuotationRequest,
  ReviewItem,
  SolarCompany,
  SolarPackage,
  UserAccount,
  UserRole,
  VerificationStatus,
  WarrantyRecord,
} from '../types';
import {
  DEFAULT_PLATFORM_SETTINGS,
  DEMO_BOOKINGS,
  DEMO_COMPANIES,
  DEMO_COMPLAINTS,
  DEMO_INQUIRIES,
  DEMO_MAINTENANCE,
  DEMO_NOTIFICATIONS,
  DEMO_PACKAGES,
  DEMO_QUOTATIONS,
  DEMO_REVIEWS,
  DEMO_USERS,
  DEMO_WARRANTIES,
} from '../data/mockData';
import { translations } from '../i18n/translations';

interface AppStoreContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currentUser: UserAccount | null;
  loginAsDemoRole: (role: UserRole, customName?: string, customEmail?: string) => void;
  registerDemoUser: (payload: {
    name: string;
    email: string;
    phone: string;
    city: string;
    role: 'consumer' | 'installer';
    companyName?: string;
  }) => void;
  logout: () => void;
  updateCurrentProfile: (updates: Partial<UserAccount>) => void;

  // Catalog & entities
  users: UserAccount[];
  companies: SolarCompany[];
  packages: SolarPackage[];
  bookings: InstallationBooking[];
  inquiries: CustomerInquiry[];
  quotations: QuotationRequest[];
  maintenanceRequests: MaintenanceRequest[];
  warranties: WarrantyRecord[];
  reviews: ReviewItem[];
  complaints: ComplaintItem[];
  notifications: NotificationItem[];
  settings: PlatformSettings;

  // Package Compare
  compareIds: string[];
  toggleComparePackage: (id: string) => void;
  clearCompare: () => void;

  // Interactive Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // CRUD & workflow mutations (Supabase-ready interface)
  addPackage: (pkg: Omit<SolarPackage, 'id'>) => void;
  updatePackage: (id: string, updates: Partial<SolarPackage>) => void;
  deletePackage: (id: string) => void;
  setPackageApproval: (id: string, status: ApprovalStatus) => void;

  addBooking: (booking: Omit<InstallationBooking, 'id' | 'createdAt' | 'status' | 'progressPercent'>) => void;
  updateBookingStatus: (id: string, status: BookingStatus, progressPercent?: number, notes?: string) => void;
  rescheduleBooking: (id: string, preferredDate: string, notes?: string) => void;
  deleteBooking: (id: string) => void;

  addInquiry: (inquiry: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: CustomerInquiry['status']) => void;

  addQuotationRequest: (req: Omit<QuotationRequest, 'id' | 'createdAt' | 'status'>) => void;
  sendQuotationResponse: (id: string, quotedAmountPkr: number, installerNotes: string) => void;
  updateQuotationStatus: (id: string, status: QuotationRequest['status']) => void;

  addMaintenanceRequest: (req: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'status'>) => void;
  updateMaintenanceStatus: (id: string, status: MaintenanceStatus, technicianNotes?: string) => void;
  deleteMaintenanceRequest: (id: string) => void;

  addWarrantyRecord: (record: Omit<WarrantyRecord, 'id'>) => void;
  updateWarrantyRecord: (id: string, updates: Partial<WarrantyRecord>) => void;

  addReview: (review: Omit<ReviewItem, 'id' | 'createdAt' | 'status'>) => void;
  updateReviewStatus: (id: string, status: ReviewItem['status']) => void;
  deleteReview: (id: string) => void;

  addComplaint: (complaint: Omit<ComplaintItem, 'id' | 'createdAt' | 'status'>) => void;
  updateComplaintStatus: (id: string, status: ComplaintStatus, resolutionNote?: string, priority?: ComplaintItem['priority']) => void;

  addCompany: (company: Omit<SolarCompany, 'id' | 'documents' | 'rating' | 'reviewCount' | 'completedInstallations'>) => void;
  deleteCompany: (id: string) => void;
  setCompanyVerification: (id: string, status: VerificationStatus) => void;
  updateCompanyProfile: (id: string, updates: Partial<SolarCompany>) => void;
  addCompanyDocument: (companyId: string, name: string, type: string) => void;
  updateCompanyDocumentStatus: (companyId: string, docId: string, status: VerificationStatus) => void;
  deleteCompanyDocument: (companyId: string, docId: string) => void;

  addAdminUser: (payload: { name: string; email: string; phone: string; city: string }) => void;
  addUserAccount: (payload: { name: string; email: string; phone: string; city: string; role: UserRole }) => void;
  updateUserAccount: (id: string, updates: Partial<UserAccount>) => void;
  toggleUserStatus: (id: string) => void;
  deleteUser: (id: string) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: UserRole) => void;
  broadcastNotification: (targetRole: UserRole | 'all', title: string, message: string) => void;

  updatePlatformSettings: (updates: Partial<PlatformSettings>) => void;
  resetDemoData: () => void;
}

const AppStoreContext = createContext<AppStoreContextValue | undefined>(undefined);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [users, setUsers] = useState<UserAccount[]>(DEMO_USERS);
  const [companies, setCompanies] = useState<SolarCompany[]>(DEMO_COMPANIES);
  const [packages, setPackages] = useState<SolarPackage[]>(DEMO_PACKAGES);
  const [bookings, setBookings] = useState<InstallationBooking[]>(DEMO_BOOKINGS);
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(DEMO_INQUIRIES);
  const [quotations, setQuotations] = useState<QuotationRequest[]>(DEMO_QUOTATIONS);
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>(DEMO_MAINTENANCE);
  const [warranties, setWarranties] = useState<WarrantyRecord[]>(DEMO_WARRANTIES);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEMO_REVIEWS);
  const [complaints, setComplaints] = useState<ComplaintItem[]>(DEMO_COMPLAINTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(DEMO_NOTIFICATIONS);
  const [settings, setSettings] = useState<PlatformSettings>(DEFAULT_PLATFORM_SETTINGS);
  const [compareIds, setCompareIds] = useState<string[]>(['pkg-3kw-1', 'pkg-5kw-1']);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const t = (key: string): string => {
    return translations[language][key] ?? translations.en[key] ?? key;
  };

  const loginAsDemoRole = (role: UserRole, customName?: string, customEmail?: string) => {
    const matched = users.find((u) => u.role === role);
    if (matched) {
      setCurrentUser({
        ...matched,
        name: customName?.trim() ? customName.trim() : matched.name,
        email: customEmail?.trim() ? customEmail.trim() : matched.email,
      });
      showToast(`Signed in to ${role.replace('_', ' ')} demo portal`);
    }
  };

  const registerDemoUser = (payload: {
    name: string;
    email: string;
    phone: string;
    city: string;
    role: 'consumer' | 'installer';
    companyName?: string;
  }) => {
    const newId = `usr-${Date.now()}`;
    let companyId: string | undefined;

    if (payload.role === 'installer') {
      companyId = `comp-${Date.now()}`;
      const newCompany: SolarCompany = {
        id: companyId,
        name: payload.companyName?.trim() || `${payload.name} Solar (Demo)`,
        tagline: 'Newly Registered Demo Installer',
        city: payload.city,
        serviceAreas: [payload.city],
        pecLicenseNo: 'Pending Submission (Demo)',
        verificationStatus: 'pending',
        rating: 5.0,
        reviewCount: 0,
        completedInstallations: 0,
        yearsExperience: 1,
        phone: payload.phone,
        whatsapp: payload.phone,
        email: payload.email,
        address: `${payload.city}, Pakistan`,
        description: 'Demo installer account awaiting verification review.',
        brandCode: (payload.companyName || payload.name).slice(0, 3).toUpperCase(),
        accentColor: '#0866D9',
        documents: [],
      };
      setCompanies((prev) => [newCompany, ...prev]);
    }

    const newUser: UserAccount = {
      id: newId,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      city: payload.city,
      role: payload.role,
      status: 'active',
      joinedAt: new Date().toISOString().slice(0, 10),
      companyId,
    };

    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    showToast(`Demo account created for ${payload.name}`);
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Signed out of demo portal');
  };

  const updateCurrentProfile = (updates: Partial<UserAccount>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    showToast('Profile updated');
  };

  const toggleComparePackage = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 solar packages at once.');
        return prev;
      }
      showToast('Added package to comparison.');
      return [...prev, id];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const addPackage = (pkg: Omit<SolarPackage, 'id'>) => {
    const company = companies.find((c) => c.id === pkg.companyId);
    const shouldAutoApprove =
      settings.autoApproveVerifiedCompanyPackages && company?.verificationStatus === 'verified';
    const newPkg: SolarPackage = {
      ...pkg,
      id: `pkg-${Date.now()}`,
      approvalStatus: shouldAutoApprove ? 'approved' : pkg.approvalStatus,
    };
    setPackages((prev) => [newPkg, ...prev]);
    showToast(
      shouldAutoApprove
        ? `Package "${pkg.title}" published & auto-approved.`
        : `Package "${pkg.title}" submitted.`
    );
  };

  const updatePackage = (id: string, updates: Partial<SolarPackage>) => {
    setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Package updated.');
  };

  const deletePackage = (id: string) => {
    setPackages((prev) => prev.filter((p) => p.id !== id));
    showToast('Package removed.');
  };

  const setPackageApproval = (id: string, status: ApprovalStatus) => {
    setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, approvalStatus: status } : p)));
    showToast(`Package marked as ${status}.`);
  };

  const addBooking = (booking: Omit<InstallationBooking, 'id' | 'createdAt' | 'status' | 'progressPercent'>) => {
    const newBooking: InstallationBooking = {
      ...booking,
      id: `BK-2026-${Math.floor(200 + Math.random() * 799)}`,
      status: 'pending',
      progressPercent: 10,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setBookings((prev) => [newBooking, ...prev]);
    setNotifications((prev) => [
      {
        id: `NTF-${Date.now()}`,
        targetRole: 'installer',
        title: 'New Installation Booking',
        message: `${booking.consumerName} booked ${booking.packageTitle} in ${booking.city}.`,
        createdAt: 'Just now',
        read: false,
      },
      ...prev,
    ]);
    showToast(`Booking ${newBooking.id} submitted!`);
  };

  const updateBookingStatus = (id: string, status: BookingStatus, progressPercent?: number, notes?: string) => {
    const defaultProgressMap: Record<BookingStatus, number> = {
      pending: 10,
      quoted: 15,
      confirmed: 25,
      site_survey: 40,
      installing: 75,
      completed: 100,
      cancelled: 0,
    };
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              progressPercent: progressPercent ?? defaultProgressMap[status],
              notes: notes !== undefined ? notes : b.notes,
            }
          : b
      )
    );
    showToast(`Booking ${id} updated to ${status.replace('_', ' ')}.`);
  };

  const rescheduleBooking = (id: string, preferredDate: string, notes?: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              preferredDate,
              notes: notes !== undefined ? notes : b.notes,
            }
          : b
      )
    );
    showToast(`Booking ${id} rescheduled to ${preferredDate}.`);
  };

  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    showToast(`Booking ${id} deleted.`);
  };

  const addInquiry = (inquiry: Omit<CustomerInquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInq: CustomerInquiry = {
      ...inquiry,
      id: `INQ-${Math.floor(500 + Math.random() * 499)}`,
      status: 'new',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setInquiries((prev) => [newInq, ...prev]);
    showToast('Inquiry sent to solar company.');
  };

  const updateInquiryStatus = (id: string, status: CustomerInquiry['status']) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
    showToast('Inquiry status updated.');
  };

  const addQuotationRequest = (req: Omit<QuotationRequest, 'id' | 'createdAt' | 'status'>) => {
    const newReq: QuotationRequest = {
      ...req,
      id: `QT-${Math.floor(800 + Math.random() * 199)}`,
      status: 'requested',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setQuotations((prev) => [newReq, ...prev]);
    showToast('Quotation request submitted.');
  };

  const sendQuotationResponse = (id: string, quotedAmountPkr: number, installerNotes: string) => {
    setQuotations((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, quotedAmountPkr, installerNotes, status: 'sent' } : q
      )
    );
    showToast('Quotation sent to consumer.');
  };

  const updateQuotationStatus = (id: string, status: QuotationRequest['status']) => {
    setQuotations((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    showToast(`Quotation marked as ${status}.`);
  };

  const addMaintenanceRequest = (req: Omit<MaintenanceRequest, 'id' | 'createdAt' | 'status'>) => {
    const newReq: MaintenanceRequest = {
      ...req,
      id: `MNT-${Math.floor(400 + Math.random() * 599)}`,
      status: 'open',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setMaintenanceRequests((prev) => [newReq, ...prev]);
    showToast(`Maintenance request ${newReq.id} logged.`);
  };

  const updateMaintenanceStatus = (id: string, status: MaintenanceStatus, technicianNotes?: string) => {
    setMaintenanceRequests((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status, technicianNotes: technicianNotes ?? m.technicianNotes }
          : m
      )
    );
    showToast(`Maintenance request ${id} updated.`);
  };

  const deleteMaintenanceRequest = (id: string) => {
    setMaintenanceRequests((prev) => prev.filter((m) => m.id !== id));
    showToast(`Maintenance request ${id} removed.`);
  };

  const addWarrantyRecord = (record: Omit<WarrantyRecord, 'id'>) => {
    const newRecord: WarrantyRecord = { ...record, id: `WAR-${Date.now()}` };
    setWarranties((prev) => [newRecord, ...prev]);
    showToast(`Warranty ${record.serialNumber} registered.`);
  };

  const updateWarrantyRecord = (id: string, updates: Partial<WarrantyRecord>) => {
    setWarranties((prev) => prev.map((w) => (w.id === id ? { ...w, ...updates } : w)));
    showToast('Warranty record updated.');
  };

  const addReview = (review: Omit<ReviewItem, 'id' | 'createdAt' | 'status'>) => {
    const newReview: ReviewItem = {
      ...review,
      id: `REV-${Date.now()}`,
      status: 'published',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('Thank you! Review published.');
  };

  const updateReviewStatus = (id: string, status: ReviewItem['status']) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Review status updated to ${status}.`);
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast('Review deleted.');
  };

  const addComplaint = (complaint: Omit<ComplaintItem, 'id' | 'createdAt' | 'status'>) => {
    const newComp: ComplaintItem = {
      ...complaint,
      id: `CMP-${Math.floor(200 + Math.random() * 799)}`,
      status: 'open',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setComplaints((prev) => [newComp, ...prev]);
    showToast('Complaint submitted to support team.');
  };

  const updateComplaintStatus = (
    id: string,
    status: ComplaintStatus,
    resolutionNote?: string,
    priority?: ComplaintItem['priority']
  ) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status,
              resolutionNote: resolutionNote !== undefined ? resolutionNote : c.resolutionNote,
              priority: priority ?? c.priority,
            }
          : c
      )
    );
    showToast(`Complaint ${id} updated.`);
  };

  const addCompany = (
    company: Omit<SolarCompany, 'id' | 'documents' | 'rating' | 'reviewCount' | 'completedInstallations'>
  ) => {
    const newCompany: SolarCompany = {
      ...company,
      id: `comp-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      completedInstallations: 0,
      documents: [],
    };
    setCompanies((prev) => [newCompany, ...prev]);
    showToast(`Solar company "${company.name}" added.`);
  };

  const deleteCompany = (id: string) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setPackages((prev) => prev.filter((p) => p.companyId !== id));
    showToast('Company and its listed packages removed.');
  };

  const setCompanyVerification = (id: string, status: VerificationStatus) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === id ? { ...c, verificationStatus: status } : c))
    );
    showToast(`Company verification set to ${status}.`);
  };

  const updateCompanyProfile = (id: string, updates: Partial<SolarCompany>) => {
    setCompanies((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
    showToast('Company profile saved.');
  };

  const addCompanyDocument = (companyId: string, name: string, type: string) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? {
              ...c,
              documents: [
                {
                  id: `doc-${Date.now()}`,
                  name,
                  type,
                  uploadedAt: new Date().toISOString().slice(0, 10),
                  status: 'pending',
                },
                ...c.documents,
              ],
            }
          : c
      )
    );
    showToast('Verification document uploaded (demo).');
  };

  const updateCompanyDocumentStatus = (
    companyId: string,
    docId: string,
    status: VerificationStatus
  ) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? {
              ...c,
              documents: c.documents.map((d) => (d.id === docId ? { ...d, status } : d)),
            }
          : c
      )
    );
    showToast(`Document marked as ${status}.`);
  };

  const deleteCompanyDocument = (companyId: string, docId: string) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.id === companyId
          ? { ...c, documents: c.documents.filter((d) => d.id !== docId) }
          : c
      )
    );
    showToast('Verification document removed.');
  };

  const addAdminUser = (payload: { name: string; email: string; phone: string; city: string }) => {
    const newAdmin: UserAccount = {
      id: `usr-adm-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      city: payload.city,
      role: 'admin',
      status: 'active',
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setUsers((prev) => [newAdmin, ...prev]);
    showToast(`Admin account created for ${payload.name}.`);
  };

  const addUserAccount = (payload: {
    name: string;
    email: string;
    phone: string;
    city: string;
    role: UserRole;
  }) => {
    const newAccount: UserAccount = {
      id: `usr-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      city: payload.city,
      role: payload.role,
      status: 'active',
      joinedAt: new Date().toISOString().slice(0, 10),
      companyId: payload.role === 'installer' ? companies[0]?.id : undefined,
    };
    setUsers((prev) => [newAccount, ...prev]);
    showToast(`User account created for ${payload.name}.`);
  };

  const updateUserAccount = (id: string, updates: Partial<UserAccount>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
    if (currentUser?.id === id) {
      setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev));
    }
    showToast('User account updated.');
  };

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
      )
    );
    showToast('User account status updated.');
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    showToast('User removed from demo directory.');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = (role: UserRole) => {
    setNotifications((prev) =>
      prev.map((n) => (n.targetRole === role || n.targetRole === 'all' ? { ...n, read: true } : n))
    );
  };

  const broadcastNotification = (targetRole: UserRole | 'all', title: string, message: string) => {
    const newItem: NotificationItem = {
      id: `NTF-${Date.now()}`,
      targetRole,
      title,
      message,
      createdAt: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newItem, ...prev]);
    showToast(`Notification broadcast to ${targetRole === 'all' ? 'all portals' : targetRole}.`);
  };

  const updatePlatformSettings = (updates: Partial<PlatformSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    showToast('Platform settings saved.');
  };

  const resetDemoData = () => {
    setUsers(DEMO_USERS);
    setCompanies(DEMO_COMPANIES);
    setPackages(DEMO_PACKAGES);
    setBookings(DEMO_BOOKINGS);
    setInquiries(DEMO_INQUIRIES);
    setQuotations(DEMO_QUOTATIONS);
    setMaintenanceRequests(DEMO_MAINTENANCE);
    setWarranties(DEMO_WARRANTIES);
    setReviews(DEMO_REVIEWS);
    setComplaints(DEMO_COMPLAINTS);
    setNotifications(DEMO_NOTIFICATIONS);
    setSettings(DEFAULT_PLATFORM_SETTINGS);
    showToast('All demo platform data reset to defaults.');
  };

  return (
    <AppStoreContext.Provider
      value={{
        language,
        setLanguage,
        t,
        currentUser,
        loginAsDemoRole,
        registerDemoUser,
        logout,
        updateCurrentProfile,
        users,
        companies,
        packages,
        bookings,
        inquiries,
        quotations,
        maintenanceRequests,
        warranties,
        reviews,
        complaints,
        notifications,
        settings,
        compareIds,
        toggleComparePackage,
        clearCompare,
        toastMessage,
        showToast,
        addPackage,
        updatePackage,
        deletePackage,
        setPackageApproval,
        addBooking,
        updateBookingStatus,
        rescheduleBooking,
        deleteBooking,
        addInquiry,
        updateInquiryStatus,
        addQuotationRequest,
        sendQuotationResponse,
        updateQuotationStatus,
        addMaintenanceRequest,
        updateMaintenanceStatus,
        deleteMaintenanceRequest,
        addWarrantyRecord,
        updateWarrantyRecord,
        addReview,
        updateReviewStatus,
        deleteReview,
        addComplaint,
        updateComplaintStatus,
        addCompany,
        deleteCompany,
        setCompanyVerification,
        updateCompanyProfile,
        addCompanyDocument,
        updateCompanyDocumentStatus,
        deleteCompanyDocument,
        addAdminUser,
        addUserAccount,
        updateUserAccount,
        toggleUserStatus,
        deleteUser,
        markNotificationRead,
        markAllNotificationsRead,
        broadcastNotification,
        updatePlatformSettings,
        resetDemoData,
      }}
    >
      <div dir={language === 'ur' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col">
        {children}
      </div>
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error('useAppStore must be used within AppStoreProvider');
  }
  return ctx;
}
