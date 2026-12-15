import { NextResponse } from "next/server";
import { setSession } from "@/lib/session";

const STRAPI = process.env.STRAPI_URL ?? "http://localhost:1337";

export async function GET(req: Request) {
  const query = new URL(req.url).searchParams.toString();

  const res = await fetch(`${STRAPI}/api/auth/google/callback?${query}`, {
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || !data?.jwt) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  await setSession(data.jwt);
  return NextResponse.redirect(new URL("/dashboard", req.url));
}