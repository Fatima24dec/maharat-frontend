import { NextResponse } from "next/server";

const STRAPI = process.env.STRAPI_URL ?? "http://localhost:1337";

export async function POST(req: Request) {
  const { email } = await req.json();

  // نتجاهل نتيجة Strapi عمداً ونرجّع نفس الرد دائماً،
  // حتى لا يكشف الموقع أي البُرُد مسجّلة لديه
  await fetch(`${STRAPI}/api/auth/forgot-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  }).catch(() => null);

  return NextResponse.json({ ok: true });
}