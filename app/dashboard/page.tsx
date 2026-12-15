import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import LogoutButton from "./logout-button";

const NAVY = "#202C54";

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) redirect("/api/auth/logout");

  const rows = [
    { label: "الاسم", value: user.fullName },
    { label: "الرقم الجامعي", value: user.studentId },
    { label: "التخصّص", value: user.major },
    { label: "البريد", value: user.email },
  ].filter((r) => r.value);

  return (
    <main dir="rtl" className="min-h-screen bg-[#F8FAFC] px-6 py-16">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-9 flex items-center justify-between gap-6">
          <div>
            <p className="text-[15px] text-slate-500">أهلاً بك</p>
            <h1
              className="mt-1 text-[28px] font-bold tracking-tight"
              style={{ color: NAVY }}
            >
              {user.fullName ?? user.username}
            </h1>
          </div>
          <LogoutButton />
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-6 px-7 py-5 ${
                i > 0 ? "border-t border-slate-100" : ""
              }`}
            >
              <span className="text-sm text-slate-500">{row.label}</span>
              <span className="text-[15px] font-medium text-slate-900">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}