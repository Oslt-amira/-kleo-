// app/api/waitlist/submit/route.ts (Next.js 13+ with App Router)
import { NextResponse } from "next/server";
import { count, gte } from "drizzle-orm";

import { db } from "@/db";
import { User } from "@/db/schema";

// The visible counter starts at 130. Only signups from this point forward
// contribute to later 10-person increments.
const COUNTER_BASELINE = new Date("2026-11-26T15:04:30Z");

async function getNewSignupCount() {
  const [result] = await db
    .select({ count: count() })
    .from(User)
    .where(gte(User.createTs, COUNTER_BASELINE));
  return result.count;
}

export async function GET() {
  try {
    return NextResponse.json({ count: await getNewSignupCount() });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    await db.insert(User).values({
      email_address: email,
    });

    return NextResponse.json({ success: true, count: await getNewSignupCount() });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
