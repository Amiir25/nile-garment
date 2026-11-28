import { NextResponse } from "next/server";

type InquiryPayload = {
  fullName?: string;
  businessName?: string;
  phoneNumber?: string;
  productInterest?: string;
  estimatedQuantity?: string;
  message?: string;
};

export async function POST(request: Request) {
  let data: InquiryPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!data.fullName?.trim() || !data.businessName?.trim() || !data.phoneNumber?.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }

  // TODO: persist or forward the inquiry (email via Resend/Nodemailer, Telegram bot, Google Sheet, DB…)
  console.log("New wholesale inquiry:", data);

  return NextResponse.json({ ok: true });
}
