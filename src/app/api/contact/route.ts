import { NextResponse } from "next/server";
import { sendBriefEmail } from "@/lib/email";
import { saveInquiry } from "@/lib/firebase";

type Body = {
  name?: string;
  email?: string;
  organisation?: string;
  intent?: string;
  message?: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const organisation = String(body.organisation ?? "").trim();
  const intent = String(body.intent ?? "general").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message || !isEmail(email)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    await sendBriefEmail({ name, email, organisation, intent, message });
  } catch {
    return NextResponse.json({ error: "Could not send enquiry" }, { status: 502 });
  }

  try {
    await saveInquiry({ name, email, organisation, intent, message });
  } catch {
    return NextResponse.json({ error: "Could not store inquiry" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
