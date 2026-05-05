import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  swimmer?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const data = (await request.json()) as ContactPayload;
  const name = data.name?.trim();
  const email = data.email?.trim();
  const swimmer = data.swimmer?.trim();
  const message = data.message?.trim();

  if (!name || !email || !swimmer || !message) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  console.info("Contact submission", {
    name,
    email,
    swimmer,
    message,
    submittedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
