import { cookies } from "next/headers";
import { getMe, type StrapiUser } from "./strapi";

export const TOKEN = "maharat_token";

export async function setSession(jwt: string) {
  const jar = await cookies();
  jar.set(TOKEN, jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // أسبوع
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(TOKEN);
}

export async function currentUser(): Promise<StrapiUser | null> {
  const jar = await cookies();
  const jwt = jar.get(TOKEN)?.value;
  if (!jwt) return null;

  try {
    return await getMe(jwt);
  } catch {
    return null; // رمز منتهٍ أو غير صالح
  }
}