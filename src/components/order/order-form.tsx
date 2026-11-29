"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/constants";
import { timeframeOptions } from "@/lib/order-data";
import { productCategories, products } from "@/lib/products-data";

type ItemState = { checked: boolean; qty: string };
type Status = "idle" | "submitting" | "success" | "error";
type Summary = { name: string; quantity: number }[];

const groups = productCategories.filter((c) => c.value !== "all");

export function OrderForm() {
  const preselect = useSearchParams().get("product");

  const [items, setItems] = useState<Record<string, ItemState>>(() =>
    Object.fromEntries(
      products.map((p) => [p.slug, { checked: p.slug === preselect, qty: String(p.minOrder) }])
    )
  );
  const [productError, setProductError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState<Summary>([]);

  const selected = products
    .filter((p) => items[p.slug].checked)
    .map((p) => ({ product: p, quantity: Number(items[p.slug].qty) }));
  const totalPieces = selected.reduce((sum, s) => sum + (s.quantity || 0), 0);

  function update(slug: string, patch: Partial<ItemState>) {
    setProductError(null);
    setItems((prev) => ({ ...prev, [slug]: { ...prev[slug], ...patch } }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (selected.length === 0) {
      setProductError("Choose at least one product.");
      return;
    }
    const tooLow = selected.find((s) => !(s.quantity >= s.product.minOrder));
    if (tooLow) {
      setProductError(`${tooLow.product.name}: the minimum order is ${tooLow.product.minOrder} pcs.`);
      return;
    }

    setStatus("submitting");
    try {
      const fields = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          items: selected.map((s) => ({ slug: s.product.slug, quantity: s.quantity })),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSummary(selected.map((s) => ({ name: s.product.name, quantity: s.quantity })));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") return <Success summary={summary} />;

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={onSubmit}
      noValidate={false}
      className="flex flex-col gap-space-xl rounded-xl bg-surface-container-lowest p-space-md shadow-sm lg:p-8"
    >
      {/* 1. Products */}
      <fieldset className="flex flex-col gap-space-md">
        <Legend step={1} title="Choose your products" hint="Tick a product, then set the quantity in pieces." />

        {groups.map((group) => (
          <div key={group.value} className="flex flex-col gap-space-sm">
            <h3 className="font-body text-label-sm font-semibold uppercase tracking-wider text-outline">
              {group.label}
            </h3>
            <ul className="flex flex-col gap-space-sm">
              {products
                .filter((p) => p.category === group.value)
                .map((p) => {
                  const state = items[p.slug];
                  return (
                    <li
                      key={p.slug}
                      className={cn(
                        "flex items-center gap-space-md rounded-lg p-space-sm transition-colors",
                        state.checked
                          ? "bg-surface-container ring-1 ring-primary-container/25"
                          : "bg-surface-container-low"
                      )}
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-space-sm">
                        <input
                          type="checkbox"
                          checked={state.checked}
                          onChange={(e) => update(p.slug, { checked: e.target.checked })}
                          className="size-5 shrink-0 accent-primary-container"
                        />
                        <span className="flex min-w-0 flex-col">
                          <span className="truncate font-body text-body-sm font-medium text-primary-container">
                            {p.name}
                          </span>
                          <span className="font-body text-label-sm text-outline">Min {p.minOrder} pcs</span>
                        </span>
                      </label>

                      {state.checked && (
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            inputMode="numeric"
                            min={p.minOrder}
                            value={state.qty}
                            onChange={(e) => update(p.slug, { qty: e.target.value })}
                            aria-label={`Quantity of ${p.name} in pieces`}
                            className="h-10 w-24 px-3 lg:px-3"
                          />
                          <span className="font-body text-label-sm text-outline">pcs</span>
                        </div>
                      )}
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}

        <div aria-live="polite" className="min-h-6 font-body text-body-sm">
          {productError ? (
            <p className="font-medium text-error">{productError}</p>
          ) : selected.length > 0 ? (
            <p className="text-on-surface-variant">
              {selected.length} {selected.length === 1 ? "product" : "products"} ·{" "}
              <span className="font-semibold text-primary-container">{totalPieces.toLocaleString()} pcs</span> in total
            </p>
          ) : null}
        </div>
      </fieldset>

      {/* 2. Sizes & colors */}
      <fieldset className="flex flex-col gap-space-md">
        <Legend step={2} title="Sizes and colors" hint="Optional. Tell us what mix you need." />
        <Textarea
          id="sizesColors"
          name="sizesColors"
          rows={3}
          aria-label="Sizes and colors"
          placeholder="e.g. Mostly M and L, some XL. Navy and black for the T-shirts, white for the underwear."
        />
      </fieldset>

      {/* 3. Details */}
      <fieldset className="flex flex-col gap-space-md lg:gap-6">
        <Legend step={3} title="Your details" hint="So we know who to reply to." />
        <div className="grid gap-space-md md:grid-cols-2 lg:gap-6">
          <Field label="Full Name" id="fullName">
            <Input id="fullName" name="fullName" required autoComplete="name" placeholder="e.g. Abebe Kebede" />
          </Field>
          <Field label="Shop or Business Name" id="businessName">
            <Input id="businessName" name="businessName" required autoComplete="organization" placeholder="e.g. Addis Apparel Trading" />
          </Field>
          <Field label="Phone Number" id="phoneNumber">
            <Input id="phoneNumber" name="phoneNumber" type="tel" required autoComplete="tel" placeholder="+251 9XX XXX XXX" />
          </Field>
          <Field label="Email (optional)" id="email">
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          </Field>
        </div>
      </fieldset>

      {/* 4. Delivery */}
      <fieldset className="flex flex-col gap-space-md lg:gap-6">
        <Legend step={4} title="Delivery and notes" />
        <div className="grid gap-space-md md:grid-cols-2 lg:gap-6">
          <Field label="Delivery City" id="city">
            <Input id="city" name="city" placeholder="e.g. Addis Ababa" />
          </Field>
          <Field label="When do you need it?" id="timeframe">
            <NativeSelect id="timeframe" name="timeframe" defaultValue="flexible">
              {timeframeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </NativeSelect>
          </Field>
        </div>
        <Field label="Notes (optional)" id="notes">
          <Textarea id="notes" name="notes" rows={3} placeholder="Anything else we should know, such as packaging or a sample request." />
        </Field>
      </fieldset>

      {/* Honeypot – hidden from people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-space-sm">
        <Button type="submit" disabled={submitting} className="w-full lg:w-auto lg:self-start lg:px-8">
          {submitting ? "Sending..." : (
            <>
              <span>Send Order Request</span>
              <Send className="size-[18px]" aria-hidden />
            </>
          )}
        </Button>
        <p className="font-body text-label-sm text-outline">
          This is a request, not a final order. No payment is needed now.
        </p>
        <div role="status" aria-live="polite">
          {status === "error" && (
            <p className="rounded-sm bg-error-container p-3 text-center font-body text-body-sm text-on-error-container">
              Something went wrong. Please try again, or call us.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function Legend({ step, title, hint }: { step: number; title: string; hint?: string }) {
  return (
    <legend className="mb-space-xs flex w-full items-start gap-space-sm">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-container font-headline text-label-sm font-semibold text-on-primary">
        {step}
      </span>
      <span className="flex flex-col">
        <span className="font-headline text-headline-sm font-semibold text-primary-container">{title}</span>
        {hint && <span className="font-body text-body-sm text-outline">{hint}</span>}
      </span>
    </legend>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-space-xs lg:gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

function Success({ summary }: { summary: Summary }) {
  const total = summary.reduce((s, i) => s + i.quantity, 0);
  return (
    <div role="status" className="flex flex-col items-start gap-space-md rounded-xl bg-surface-container-lowest p-space-lg shadow-sm lg:p-10">
      <span className="flex size-12 items-center justify-center rounded-full bg-secondary-container text-secondary">
        <Check className="size-6" aria-hidden />
      </span>
      <div className="flex flex-col gap-space-xs">
        <h2 className="font-headline text-headline-md font-semibold text-primary-container">Request received</h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Thank you. Our team will contact you with prices and lead times within one business day.
        </p>
      </div>

      <ul className="w-full divide-y divide-outline-variant rounded-lg bg-surface-container-low px-space-md font-body text-body-sm">
        {summary.map((i) => (
          <li key={i.name} className="flex justify-between py-space-sm">
            <span className="text-primary-container">{i.name}</span>
            <span className="font-medium text-primary-container">{i.quantity.toLocaleString()} pcs</span>
          </li>
        ))}
        <li className="flex justify-between py-space-sm font-semibold text-primary-container">
          <span>Total</span>
          <span>{total.toLocaleString()} pcs</span>
        </li>
      </ul>

      <div className="flex flex-col gap-space-sm sm:flex-row">
        <Button asChild>
          <Link href={routes.products}>Back to Products</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={routes.home}>Go to Home</Link>
        </Button>
      </div>
    </div>
  );
}
