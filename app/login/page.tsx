"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell, {
  Heading, Field, ErrorNote, Submit, Divider, GoogleButton,
} from "@/components/AuthShell";
import { useBoot, useLeave } from "@/components/Loader";
import { authDict } from "@/lib/auth-dict";
import { useLang } from "@/lib/lang";

export default function LoginPage() {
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

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier: form.get("identifier"),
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
      <Heading title={t.loginTitle} sub={t.loginSub} />

      <form onSubmit={onSubmit}>
        <Field label={t.identifier} name="identifier" type="email" autoComplete="email" />
        <Field
          label={t.password}
          name="password"
          type="password"
          autoComplete="current-password"
          action={
            <button
              type="button"
              onClick={() => go("/forgot-password")}
              className="text-[13px] text-[#0075BE] outline-none hover:underline">
              {t.forgot}
            </button>
          }
        />

        {error && <ErrorNote>{error}</ErrorNote>}

        <Submit busy={busy} label={t.submitLogin} busyLabel={t.busyLogin} />
      </form>

      <Divider label={t.or} />
      <GoogleButton label={t.google} />

      <p className="mt-7 text-center text-[15px] text-slate-500">
        {t.noAccount}{" "}
        <button
          type="button"
          onClick={() => go("/register")}
          className="font-semibold text-[#0075BE] outline-none hover:underline">
          {t.toRegister}
        </button>
      </p>
    </AuthShell>
  );
}