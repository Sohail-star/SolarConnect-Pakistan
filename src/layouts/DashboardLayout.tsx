import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { UserRole } from '../types';
import { useAppStore } from '../services/appStore';
import { BrandMark } from '../components/ui/SolarIllustrations';
import { LanguageSelector, NotificationDropdown } from '../components/ui/Controls';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

interface DashboardLayoutProps {
  portalTitle: string;
  requiredRole: UserRole;
  navItems: SidebarNavItem[];
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  children: React.ReactNode;
}

export function DashboardLayout({
  portalTitle,
  requiredRole,
  navItems,
  activeTab,
  onSelectTab,
  children,
}: DashboardLayoutProps) {
  const { currentUser, loginAsDemoRole, logout } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Enforce strict role separation (e.g., Admin cannot open Super Admin portal directly without switching)
  if (!currentUser || currentUser.role !== requiredRole) {
    const roleLabel = requiredRole.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
            <BrandMark className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-bold text-[#102B50]">{portalTitle}</h1>
          <p className="text-sm text-slate-600">
            {currentUser
              ? `You are currently signed in as ${currentUser.role.replace('_', ' ')}. This portal requires ${roleLabel} access.`
              : `Sign in with the ${roleLabel} demo account to access this dashboard.`}
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => loginAsDemoRole(requiredRole)}
              className="w-full py-2.5 rounded-xl bg-[#0866D9] text-white text-sm font-semibold hover:bg-[#0754B5]"
            >
              Continue as {roleLabel} (Demo)
            </button>
            <Link
              to="/login"
              className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#102B50] hover:bg-slate-50"
            >
              Switch Portal at Login
            </Link>
            <Link to="/" className="text-xs text-slate-500 hover:underline mt-1">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeItem = navItems.find((i) => i.id === activeTab);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:start-0 bg-[#102B50] text-slate-200">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-white/10">
          <BrandMark className="w-7 h-7 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">SolarConnect</p>
            <p className="text-[11px] text-slate-400 truncate">{portalTitle}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-start ${
                  active
                    ? 'bg-[#0866D9] text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-mono-num">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>Public Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-[#102B50] text-slate-200 flex flex-col h-full z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <span className="text-sm font-bold text-white">{portalTitle}</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const active = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-start ${
                      active ? 'bg-[#0866D9] text-white' : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-white/10 space-y-1">
              <Link
                to="/"
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Public Website</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-red-300 hover:bg-red-500/15"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:ps-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200/90 shadow-[0_1px_8px_-4px_rgba(16,43,80,0.08)] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#102B50]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-500 truncate">{portalTitle}</p>
              <h1 className="text-base sm:text-lg font-bold text-[#102B50] truncate">
                {activeItem?.label ?? 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSelector compact />
            <NotificationDropdown role={requiredRole} />
            <div className="hidden sm:block text-end ps-2 border-s border-slate-200">
              <p className="text-xs font-semibold text-[#102B50] truncate max-w-[150px]">{currentUser.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{currentUser.city}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
