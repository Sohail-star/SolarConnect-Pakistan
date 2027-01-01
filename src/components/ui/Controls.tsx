import React, { useState, useRef, useEffect } from 'react';
import { Bell, Check, Globe } from 'lucide-react';
import { useAppStore } from '../../services/appStore';
import { UserRole } from '../../types';

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage } = useAppStore();

  return (
    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shrink-0">
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
          language === 'en' ? 'bg-[#0866D9] text-white' : 'text-slate-600 hover:text-[#102B50]'
        }`}
        aria-label="Switch language to English"
      >
        {!compact && <Globe className="w-3.5 h-3.5" />}
        <span>EN</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        className={`inline-flex items-center px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
          language === 'ur' ? 'bg-[#0866D9] text-white' : 'text-slate-600 hover:text-[#102B50]'
        }`}
        aria-label="Switch language to Urdu"
      >
        <span>اردو</span>
      </button>
    </div>
  );
}

export function NotificationDropdown({ role }: { role: UserRole }) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const roleNotifications = notifications.filter(
    (n) => n.targetRole === role || n.targetRole === 'all'
  );
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#102B50] hover:bg-slate-50 transition-colors"
        aria-label="Open notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0866D9] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-lg z-40 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <span className="text-sm font-semibold text-[#102B50]">Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => markAllNotificationsRead(role)}
                className="text-xs font-medium text-[#0866D9] hover:underline inline-flex items-center gap-1"
              >
                <Check className="w-3 h-3" />
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
            {roleNotifications.length === 0 ? (
              <p className="p-4 text-xs text-slate-500 text-center">No notifications right now.</p>
            ) : (
              roleNotifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => markNotificationRead(item.id)}
                  className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
                    item.read ? 'opacity-70' : 'bg-[#EFF6FF]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#102B50]">{item.title}</span>
                    <span className="text-[11px] text-slate-400 shrink-0">{item.createdAt}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.message}</p>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ToastBanner() {
  const { toastMessage } = useAppStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#102B50] text-white text-sm font-medium shadow-lg border border-white/10">
      {toastMessage}
    </div>
  );
}
