"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell, {
  Heading, Field, ErrorNote, Submit, Divider, GoogleButton,
} from "@/components/AuthShell";
import { useBoot, useLeave } from "@/components/Loader";
import { authDict } from "@/lib/auth-dict";
import { useLang } from "@/lib/lang";

export default function RegisterPage() {
  const router = useRouter();
  const booting = useBoot();
  const { leaving, go } = useLeave();
  const { lang, changeLang, switching } = useLang();

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const t = authDict[lang];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: form.get("fullName"),
        studentId: form.get("studentId"),
        email: form.get("email"),
        major: form.get("major"),
        password: form.get("password"),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      setBusy(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell
      lang={lang}
      onLang={changeLang}
      loading={booting || leaving || switching || busy}
      go={go}>
      <Heading title={t.registerTitle} sub={t.registerSub} />

      <form onSubmit={onSubmit}>
        <Field label={t.fullName} name="fullName" type="text" />
        <Field label={t.studentId} name="studentId" type="text" inputMode="numeric" />
        <Field label={t.email} name="email" type="email" autoComplete="email" />

        <label className="mb-4 block">
          <span className="mb-1.5 block text-[13px] font-medium text-slate-700">{t.major}</span>
          <select
            name="major"
            required
            defaultValue=""
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[15px] text-slate-900 outline-none transition-colors focus:border-[#0075BE]">
            <option value="" disabled>{t.chooseMajor}</option>
            {t.majors.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <Field
          label={t.password}
          name="password"
          type="password"
          autoComplete="new-password"
          hint={t.passwordHint}
        />

        {error && <ErrorNote>{error}</ErrorNote>}

        <Submit busy={busy} label={t.submitRegister} busyLabel={t.busyRegister} />
      </form>

      <Divider label={t.or} />
      <GoogleButton label={t.google} />

      <p className="mt-7 text-center text-[15px] text-slate-500">
        {t.haveAccount}{" "}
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