import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { HomePage } from '../pages/public/HomePage';
import { PackagesPage } from '../pages/public/PackagesPage';
import { PackageDetailsPage } from '../pages/public/PackageDetailsPage';
import { ComparePackagesPage } from '../pages/public/ComparePackagesPage';
import { CalculatorPage } from '../pages/public/CalculatorPage';
import { CompaniesPage } from '../pages/public/CompaniesPage';
import { CompanyDetailsPage } from '../pages/public/CompanyDetailsPage';
import { ServicesPage } from '../pages/public/ServicesPage';
import { AboutPage, ContactPage, FaqPage } from '../pages/public/InfoPages';
import { LoginPage, RegisterPage } from '../pages/public/AuthPages';
import { ConsumerDashboard } from '../dashboards/consumer/ConsumerDashboard';
import { InstallerDashboard } from '../dashboards/installer/InstallerDashboard';
import { AdminDashboard } from '../dashboards/admin/AdminDashboard';
import { SuperAdminDashboard } from '../dashboards/super-admin/SuperAdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:id" element={<PackageDetailsPage />} />
          <Route path="/compare" element={<ComparePackagesPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/:id" element={<CompanyDetailsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route path="/portal/consumer" element={<ConsumerDashboard />} />
        <Route path="/portal/installer" element={<InstallerDashboard />} />
        <Route path="/portal/admin" element={<AdminDashboard />} />
        <Route path="/portal/super-admin" element={<SuperAdminDashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
