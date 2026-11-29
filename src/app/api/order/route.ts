import { NextResponse } from "next/server";
import { notify } from "@/lib/notify";
import { products } from "@/lib/products-data";
import { timeframeOptions } from "@/lib/order-data";

type Body = {
  fullName?: string;
  businessName?: string;
  phoneNumber?: string;
  email?: string;
  city?: string;
  timeframe?: string;
  sizesColors?: string;
  notes?: string;
  website?: string; // honeypot
  items?: { slug?: string; quantity?: number }[];
};

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Bots fill the hidden field. Pretend success and drop it.
  if (body.website) return NextResponse.json({ ok: true });

  const fullName = clean(body.fullName, 120);
  const businessName = clean(body.businessName, 160);
  const phoneNumber = clean(body.phoneNumber, 40);
  const email = clean(body.email, 160);
  const city = clean(body.city, 120);
  const sizesColors = clean(body.sizesColors, 1000);
  const notes = clean(body.notes, 2000);
  const timeframe =
    timeframeOptions.find((t) => t.value === body.timeframe)?.label ?? "Not specified";

  if (!fullName || !businessName || phoneNumber.replace(/\D/g, "").length < 9) {
    return NextResponse.json({ error: "Missing or invalid contact details" }, { status: 422 });
  }

  // Re-validate items against our own product list (never trust the client)
  const lines: string[] = [];
  let total = 0;
  for (const item of body.items ?? []) {
    const product = products.find((p) => p.slug === item.slug);
    const quantity = Number(item.quantity);
    if (!product || !Number.isFinite(quantity) || quantity < product.minOrder) {
      return NextResponse.json({ error: "Invalid product or quantity" }, { status: 422 });
    }
    total += quantity;
    lines.push(`- ${product.name}: ${quantity} pcs`);
  }
  if (lines.length === 0) {
    return NextResponse.json({ error: "No products selected" }, { status: 422 });
  }

  const text = [
    `Name: ${fullName}`,
    `Business: ${businessName}`,
    `Phone: ${phoneNumber}`,
    `Email: ${email || "-"}`,
    `City: ${city || "-"}`,
    `Needed: ${timeframe}`,
    "",
    "Products:",
    ...lines,
    `Total: ${total} pcs`,
    "",
    `Sizes / colors: ${sizesColors || "-"}`,
    `Notes: ${notes || "-"}`,
  ].join("\n");

  const result = await notify({
    subject: `New wholesale order request – ${businessName}`,
    text,
    replyTo: email || undefined,
  });

  // A channel is configured but every one failed → tell the user to try again
  if (result.configured && !result.delivered) {
    return NextResponse.json({ error: "Could not deliver your request" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
