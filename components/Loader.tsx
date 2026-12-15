"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const NAVY = "#202C54";

export default function Loader({ show }: { show: boolean }) {
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-0 z-[100] grid place-items-center transition-opacity duration-300 ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      style={{ background: NAVY }}>
      <div className="flex flex-col items-center gap-7">
        <img
          src="/logo.png"
          alt=""
          className="h-16 w-16 object-contain brightness-0 invert"
        />
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/25 border-t-white" />
      </div>
    </div>
  );
}

/* شاشة الفتح عند دخول أي صفحة */
export function useBoot(minMs = 650) {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), minMs);
    return () => window.clearTimeout(t);
  }, [minMs]);

  return booting;
}

/* شاشة الانتقال بين الصفحات */
export function useLeave() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  const go = useCallback(
    (href: string) => {
      setLeaving(true);
      router.push(href);
    },
    [router]
  );

  return { leaving, go };
}