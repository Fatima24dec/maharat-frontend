import { NextResponse } from "next/server";
import { register } from "@/lib/strapi";
import { setSession } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const input = await req.json();
    const { jwt, user } = await register(input);
    await setSession(jwt);
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}