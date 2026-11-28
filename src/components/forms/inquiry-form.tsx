"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { productInterestOptions } from "@/lib/constants";

type Status = "idle" | "submitting" | "success" | "error";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const payload = Object.fromEntries(new FormData(form));
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-space-md rounded-xl bg-surface-container-lowest p-space-md shadow-sm lg:gap-6 lg:p-8"
    >
      <div className="grid gap-space-md md:grid-cols-2 lg:gap-6">
        <Field label="Full Name" id="fullName">
          <Input id="fullName" name="fullName" required placeholder="e.g. Abebe Kebede" />
        </Field>
        <Field label="Shop or Business Name" id="businessName">
          <Input
            id="businessName"
            name="businessName"
            required
            placeholder="e.g. Addis Apparel Trading"
          />
        </Field>
      </div>

      <div className="grid gap-space-md md:grid-cols-2 lg:gap-6">
        <Field label="Phone Number" id="phoneNumber">
          <Input id="phoneNumber" name="phoneNumber" type="tel" required placeholder="+251 9XX XXX XXX" />
        </Field>
        <Field label="Product Interest" id="productInterest">
          <NativeSelect id="productInterest" name="productInterest" defaultValue="" required>
            <option value="" disabled>
              Select Product
            </option>
            {productInterestOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>

      <Field label="Estimated Order Quantity (pcs)" id="estimatedQuantity">
        <Input
          id="estimatedQuantity"
          name="estimatedQuantity"
          type="number"
          min={100}
          inputMode="numeric"
          placeholder="e.g. 500"
        />
      </Field>

      <Field label="Message" id="message">
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Detail your wholesale requirements, preferred delivery timelines, or fabric preferences..."
        />
      </Field>

      <Button type="submit" disabled={submitting} className="mt-space-xs w-full lg:mt-0 lg:w-auto lg:self-start lg:px-8">
        {submitting ? (
          "Submitting..."
        ) : status === "success" ? (
          <>
            <span>Inquiry Sent</span>
            <Check className="size-[18px]" aria-hidden />
          </>
        ) : (
          <>
            <span>Send Inquiry</span>
            <Send className="size-[18px] lg:hidden" aria-hidden />
          </>
        )}
      </Button>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="rounded-sm bg-secondary-container p-3 text-center font-body text-body-sm text-on-secondary-container">
            Thank you. Your wholesale inquiry has been recorded. Our team will contact you shortly.
          </p>
        )}
        {status === "error" && (
          <p className="rounded-sm bg-error-container p-3 text-center font-body text-body-sm text-on-error-container">
            Something went wrong. Please check your details and try again.
          </p>
        )}
      </div>
    </form>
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
