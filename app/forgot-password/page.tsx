"use client";

import { useState } from "react";
import AuthShell, { Heading, Field, Submit } from "@/components/AuthShell";
import { useBoot, useLeave } from "@/components/Loader";
import { authDict } from "@/lib/auth-dict";
import { useLang } from "@/lib/lang";

export default function ForgotPasswordPage() {
  const booting = useBoot();
  const { leaving, go } = useLeave();
  const { lang, changeLang, switching } = useLang();

  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const t = authDict[lang];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);

    const form = new FormData(e.currentTarget);

    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email") }),
    });

    setBusy(false);
    setDone(true);
  }

  return (
    <AuthShell
      lang={lang}
      onLang={changeLang}
      loading={booting || leaving || switching}
      go={go}>
      <Heading title={t.forgotTitle} sub={t.forgotSub} />

      {done ? (
        <p className="rounded-xl bg-emerald-50 px-5 py-4 text-[15px] leading-relaxed text-emerald-800">
          {t.sent}
        </p>
      ) : (
        <form onSubmit={onSubmit}>
          <Field label={t.email} name="email" type="email" autoComplete="email" />
          <Submit busy={busy} label={t.sendLink} busyLabel={t.busySend} />
        </form>
      )}

      <p className="mt-7 text-center text-[15px] text-slate-500">
        <button
          type="button"
          onClick={() => go("/login")}
          className="font-semibold text-[#0075BE] outline-none hover:underline">
          {t.toLogin}
        </button>
      </p>
    </AuthShell>
  );
}