import { clsx } from "clsx";
import type React from "react";

export const Panel = ({
  title,
  icon,
  right,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(124,110,245,0.06),0_16px_40px_rgba(0,0,0,0.35)]">
    <div className="flex items-center justify-between gap-3 border-b border-white/5 px-5 py-4">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm font-semibold text-slate-100">{title}</span>
      </div>
      {right}
    </div>
    <div className="p-5">{children}</div>
  </div>
);

export const Field = ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between gap-3">
      <div className="text-xs font-medium text-slate-300">{label}</div>
      {hint ? <div className="text-[11px] text-slate-500">{hint}</div> : null}
    </div>
    {children}
  </div>
);

export const Button = ({
  children,
  onClick,
  disabled,
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "ghost";
  className?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={clsx(
      "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60",
      variant === "primary"
        ? "bg-gradient-to-br from-[#7c6ef5] to-[#6d28d9] text-white shadow-[0_14px_30px_-16px_rgba(124,110,245,0.6)] hover:brightness-110"
        : "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#7c6ef5]/40 hover:bg-white/[0.05]",
      className
    )}
  >
    {children}
  </button>
);

export const Textarea = ({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    rows={rows}
    className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#7c6ef5]/50 focus:outline-none"
    placeholder={placeholder}
  />
);

export const Input = ({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) => (
  <input
    value={value}
    type={type}
    onChange={(e) => onChange(e.target.value)}
    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#7c6ef5]/50 focus:outline-none"
    placeholder={placeholder}
  />
);

export const Divider = () => <div className="h-px w-full bg-white/5" />;

export const Badge = ({ text }: { text: string }) => (
  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
    {text}
  </span>
);

