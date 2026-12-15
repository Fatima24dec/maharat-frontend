const STRAPI = process.env.STRAPI_URL ?? "http://localhost:1337";

export type StrapiUser = {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  studentId?: string;
  major?: string;
};

const MESSAGES: Record<string, string> = {
  "Invalid identifier or password": "الرقم الجامعي أو كلمة المرور غير صحيحة",
  "Email or Username are already taken": "هذا الحساب مسجّل مسبقاً",
  "email is a required field": "البريد الإلكتروني مطلوب",
  "password is a required field": "كلمة المرور مطلوبة",
  "username is a required field": "الرقم الجامعي مطلوب",
  "password must be at least 6 characters": "كلمة المرور ٦ أحرف على الأقل",
  "email must be a valid email": "صيغة البريد الإلكتروني غير صحيحة",
};

function arabicError(message?: string) {
  if (!message) return "تعذّر إتمام الطلب، حاولي مرة أخرى";
  return MESSAGES[message] ?? message;
}

async function call<T>(path: string, init: RequestInit): Promise<T> {
  const res = await fetch(`${STRAPI}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    cache: "no-store",
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(arabicError(body?.error?.message));
  }

  return body as T;
}

export function login(identifier: string, password: string) {
  return call<{ jwt: string; user: StrapiUser }>("/api/auth/local", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
}

export async function register(input: {
  fullName: string;
  studentId: string;
  email: string;
  major: string;
  password: string;
}) {
  // الخطوة الأولى — ما يعرفه Strapi
  const auth = await call<{ jwt: string; user: StrapiUser }>(
    "/api/auth/local/register",
    {
      method: "POST",
      body: JSON.stringify({
        username: input.studentId,
        email: input.email,
        password: input.password,
      }),
    }
  );

  // الخطوة الثانية — نقطتنا نحن
  const user = await call<StrapiUser>("/api/profile", {
    method: "PUT",
    headers: { Authorization: `Bearer ${auth.jwt}` },
    body: JSON.stringify({
      fullName: input.fullName,
      studentId: input.studentId,
      major: input.major,
    }),
  });

  return { jwt: auth.jwt, user };
}

export function getMe(jwt: string) {
  return call<StrapiUser>("/api/users/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${jwt}` },
  });
}