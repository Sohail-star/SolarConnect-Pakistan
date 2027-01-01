export type UserRole = 'super_admin' | 'admin' | 'consumer' | 'installer';

export type Language = 'en' | 'ur';

export type VerificationStatus = 'verified' | 'pending' | 'rejected';

export type ApprovalStatus = 'approved' | 'pending' | 'rejected';

export type BookingStatus =
  | 'pending'
  | 'quoted'
  | 'confirmed'
  | 'site_survey'
  | 'installing'
  | 'completed'
  | 'cancelled';

export type MaintenanceStatus = 'open' | 'scheduled' | 'in_progress' | 'resolved';

export type ComplaintStatus = 'open' | 'investigating' | 'resolved';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  role: UserRole;
  status: 'active' | 'suspended';
  joinedAt: string;
  companyId?: string;
  address?: string;
}

export interface SolarCompany {
  id: string;
  name: string;
  tagline: string;
  city: string;
  serviceAreas: string[];
  pecLicenseNo: string;
  verificationStatus: VerificationStatus;
  rating: number;
  reviewCount: number;
  completedInstallations: number;
  yearsExperience: number;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  description: string;
  brandCode: string;
  accentColor: string;
  documents: {
    id: string;
    name: string;
    type: string;
    uploadedAt: string;
    status: VerificationStatus;
  }[];
}

export interface SolarPackage {
  id: string;
  title: string;
  capacityKw: 3 | 5 | 10 | 15;
  systemType: 'Hybrid' | 'On-Grid' | 'Off-Grid';
  panels: string;
  panelCount: number;
  inverter: string;
  battery: string;
  estimatedPricePkr: number;
  monthlyEstGenerationKwh: number;
  warrantyYears: string;
  companyId: string;
  companyName: string;
  approvalStatus: ApprovalStatus;
  popularTag?: 'Best Value' | 'Most Popular' | 'Commercial Choice';
  specifications: {
    roofSpaceSqFt: number;
    installationDays: string;
    netMeteringIncluded: boolean;
    structureType: string;
    monitoringApp: boolean;
    idealFor: string;
  };
}

export interface InstallationBooking {
  id: string;
  consumerId: string;
  consumerName: string;
  consumerPhone: string;
  city: string;
  address: string;
  packageId: string;
  packageTitle: string;
  capacityKw: number;
  companyId: string;
  companyName: string;
  preferredDate: string;
  estimatedPricePkr: number;
  status: BookingStatus;
  progressPercent: number;
  notes: string;
  createdAt: string;
}

export interface CustomerInquiry {
  id: string;
  consumerName: string;
  consumerPhone: string;
  city: string;
  companyId: string;
  companyName: string;
  packageTitle?: string;
  monthlyBillPkr: number;
  message: string;
  status: 'new' | 'replied' | 'converted';
  createdAt: string;
}

export interface QuotationRequest {
  id: string;
  consumerId: string;
  consumerName: string;
  city: string;
  companyId: string;
  companyName: string;
  capacityKw: number;
  systemType: 'Hybrid' | 'On-Grid' | 'Off-Grid';
  monthlyBillPkr: number;
  roofType: string;
  quotedAmountPkr?: number;
  installerNotes?: string;
  status: 'requested' | 'sent' | 'accepted' | 'declined';
  createdAt: string;
}

export interface MaintenanceRequest {
  id: string;
  consumerId: string;
  consumerName: string;
  city: string;
  companyId: string;
  companyName: string;
  serviceType:
    | 'Panel Cleaning'
    | 'Inverter Repair'
    | 'Battery Inspection'
    | 'Wiring & Earthing Check'
    | 'Annual Maintenance';
  systemCapacityKw: number;
  description: string;
  preferredDate: string;
  status: MaintenanceStatus;
  technicianNotes?: string;
  createdAt: string;
}

export interface WarrantyRecord {
  id: string;
  consumerId: string;
  packageTitle: string;
  companyName: string;
  installationDate: string;
  panelWarrantyUntil: string;
  inverterWarrantyUntil: string;
  batteryWarrantyUntil: string;
  serialNumber: string;
  lastServiceDate: string;
  nextServiceDue: string;
}

export interface ReviewItem {
  id: string;
  consumerId: string;
  consumerName: string;
  city: string;
  companyId: string;
  companyName: string;
  packageTitle: string;
  rating: number;
  comment: string;
  status: 'published' | 'flagged' | 'hidden';
  createdAt: string;
}

export interface ComplaintItem {
  id: string;
  reporterName: string;
  reporterRole: 'consumer' | 'installer';
  subject: string;
  companyName: string;
  description: string;
  priority: 'normal' | 'high';
  status: ComplaintStatus;
  resolutionNote?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  targetRole: UserRole | 'all';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PlatformSettings {
  platformName: string;
  supportPhone: string;
  supportWhatsapp: string;
  supportEmail: string;
  defaultTariffPkrPerUnit: number;
  netMeteringEnabled: boolean;
  autoApproveVerifiedCompanyPackages: boolean;
  maintenanceAlertBanner: string;
}

export interface SolarCalculationResult {
  monthlyBillPkr: number;
  monthlyUnits: number;
  tariffUsed: number;
  recommendedCapacityKw: 3 | 5 | 10 | 15;
  exactRequiredKw: number;
  estimatedCostPkr: number;
  estimatedMonthlySavingsPkr: number;
  estimatedAnnualGenerationKwh: number;
  paybackYearsMin: number;
  paybackYearsMax: number;
}
