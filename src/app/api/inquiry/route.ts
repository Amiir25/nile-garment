import { NextResponse } from "next/server";
import { notify } from "@/lib/notify";

type InquiryPayload = {
  fullName?: string;
  businessName?: string;
  phoneNumber?: string;
  productInterest?: string;
  estimatedQuantity?: string;
  message?: string;
};

const clean = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let data: InquiryPayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const fullName = clean(data.fullName, 120);
  const businessName = clean(data.businessName, 160);
  const phoneNumber = clean(data.phoneNumber, 40);

  if (!fullName || !businessName || !phoneNumber) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }

  const result = await notify({
    subject: `New website inquiry – ${businessName}`,
    text: [
      `Name: ${fullName}`,
      `Business: ${businessName}`,
      `Phone: ${phoneNumber}`,
      `Product interest: ${clean(data.productInterest, 60) || "-"}`,
      `Estimated quantity: ${clean(data.estimatedQuantity, 40) || "-"}`,
      "",
      `Message: ${clean(data.message, 2000) || "-"}`,
    ].join("\n"),
  });

  if (result.configured && !result.delivered) {
    return NextResponse.json({ error: "Could not deliver your inquiry" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
