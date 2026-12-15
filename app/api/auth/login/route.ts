import { NextResponse } from "next/server";
import { login } from "@/lib/strapi";
import { setSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const { identifier, password } = await req.json();
    const { jwt, user } = await login(identifier, password);
    await setSession(jwt);
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}