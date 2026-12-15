"use client";

import Loader from "@/components/Loader";
import { authDict } from "@/lib/auth-dict";
import type { Lang } from "@/lib/lang";

const NAVY = "#202C54";
const BLUE = "#0075BE";

export default function AuthShell({
  lang,
  onLang,
  loading,
  go,
  children,
}: {
  lang: Lang;
  onLang: (l: Lang) => void;
  loading: boolean;
  go: (href: string) => void;
  children: React.ReactNode;
}) {
  const t = authDict[lang];
  const ar = lang === "ar";

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="grid h-screen overflow-hidden lg:grid-cols-[1fr_1.05fr]">
      <Loader show={loading} />

      {/* ===== جانب النموذج ===== */}
      <div className="flex flex-col overflow-y-auto bg-white px-6 py-7 sm:px-14">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => go("/")}
            className="flex items-center gap-2 text-[13px] text-slate-400 outline-none transition-colors hover:text-slate-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
              className={`h-4 w-4 ${ar ? "rotate-180" : ""}`}>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t.back}
          </button>

          <div className="flex items-center gap-1.5 text-[13px] font-semibold">
            <button type="button" onClick={() => onLang("ar")}
              className="outline-none transition-colors"
              style={{ color: ar ? NAVY : "#94A3B8" }}>
              AR
            </button>
            <span className="text-slate-300">/</span>
            <button type="button" onClick={() => onLang("en")}
              className="outline-none transition-colors"
              style={{ color: !ar ? NAVY : "#94A3B8" }}>
              EN
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </div>

      {/* ===== لوحة الكلية ===== */}
      <div className="relative hidden overflow-hidden lg:block" style={{ background: NAVY }}>
        <img src="/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(205deg, rgba(32,44,84,.30), rgba(32,44,84,.94))" }}
        />

        <div className="relative flex h-full flex-col justify-between px-14 pb-28 pt-12 text-white">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-12 w-12 object-contain brightness-0 invert" />
            <div>
              <div className="text-[17px] font-extrabold tracking-tight">{t.system}</div>
              <div className="text-[13px] text-white/55">{t.college}</div>
            </div>
          </div>

          <div>
            <div className="mb-7 h-1 w-14 rounded-full" style={{ background: BLUE }} />
            <p className="max-w-sm text-[34px] font-extrabold leading-[1.35] tracking-tight">
              {t.quote}
            </p>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
              {t.quoteSub}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== عناصر مشتركة ===== */

export function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-7">
      <h1 className="text-[28px] font-extrabold tracking-tight" style={{ color: NAVY }}>
        {title}
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-500">{sub}</p>
    </div>
  );
}

export function Field({
  label, name, type, autoComplete, inputMode, hint, action,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  inputMode?: "numeric";
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <label className="mb-4 block">
      <span className="mb-1.5 flex items-center justify-between">
        <span className="text-[13px] font-medium text-slate-700">{label}</span>
        {action}
      </span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        inputMode={inputMode}
        minLength={type === "password" ? 6 : undefined}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] text-slate-900 outline-none transition-colors focus:border-[#0075BE]"
      />
      {hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>}
    </label>
  );
}

export function ErrorNote({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{children}</p>;
}

export function Submit({ busy, label, busyLabel }: { busy: boolean; label: string; busyLabel: string }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="w-full rounded-xl px-6 py-3 text-[15px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-55"
      style={{ background: NAVY }}>
      {busy ? busyLabel : label}
    </button>
  );
}

export function Divider({ label }: { label: string }) {
  return (
    <div className="my-5 flex items-center gap-4">
      <div className="h-px flex-1 bg-slate-200" />
      <span className="text-xs text-slate-400">{label}</span>
      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

export function GoogleButton({ label }: { label: string }) {
  const strapi = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

  return (
    <a
      href={`${strapi}/api/connect/google`}
      className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-3 text-[15px] font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50">
      <img src="/google.png" alt="" className="h-5 w-5" />
      {label}
    </a>
  );
}