import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, ShieldCheck } from 'lucide-react';

export function StatCard({
  label,
  value,
  subtext,
  icon,
  tone = 'blue',
}: {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: React.ReactNode;
  tone?: 'blue' | 'green' | 'amber' | 'navy';
}) {
  const iconBg =
    tone === 'green'
      ? 'bg-[#16A34A]/10 text-[#16A34A]'
      : tone === 'amber'
      ? 'bg-amber-50 text-amber-600'
      : tone === 'navy'
      ? 'bg-[#102B50]/10 text-[#102B50]'
      : 'bg-[#EFF6FF] text-[#0866D9]';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_10px_-4px_rgba(16,43,80,0.06)] p-5 flex items-start justify-between gap-4 hover:border-[#0866D9]/35 transition-colors">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500 truncate">{label}</p>
        <p className="mt-2 text-2xl font-extrabold text-[#102B50] font-mono-num">{value}</p>
        {subtext && <p className="mt-1 text-xs text-slate-500">{subtext}</p>}
      </div>
      {icon && <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>{icon}</div>}
    </div>
  );
}

export function StatusText({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  if (['verified', 'approved', 'completed', 'resolved', 'published', 'active', 'accepted', 'converted'].includes(normalized)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A] whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </span>
    );
  }

  if (['rejected', 'cancelled', 'suspended', 'hidden', 'declined'].includes(normalized)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </span>
    );
  }

  if (['installing', 'in_progress', 'investigating', 'sent', 'scheduled', 'confirmed', 'site_survey', 'replied'].includes(normalized)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0866D9] whitespace-nowrap">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </span>
    );
  }

  if (['flagged', 'high'].includes(normalized)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 whitespace-nowrap">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 whitespace-nowrap">
      <Clock className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}
