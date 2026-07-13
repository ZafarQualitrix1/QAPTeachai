"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, Globe, Clock, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Button } from "@/components/ui/Button";

const contactDetails = [
  { icon: Mail, label: "Email", value: "contact@qaptechai.com" },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0198" },
  { icon: Globe, label: "Website", value: "qaptechai.com" },
  { icon: Clock, label: "Business Hours", value: "Mon – Fri, 9:00 AM – 6:00 PM (GMT)" },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 900);
  }

  return (
    <section id="contact" className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact Us"
          title="Tell us about your QA project"
          description="Share a few details and our team will get back to you within one business day."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <RevealOnScroll className="lg:col-span-3 rounded-3xl border border-border bg-surface p-6 sm:p-8">
            {status === "success" ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="font-heading mt-5 text-xl font-semibold text-foreground">
                  Thanks for reaching out!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  We&apos;ve received your project details and will get back to you within one
                  business day.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full Name" name="name" placeholder="Jane Doe" required />
                  <Field label="Work Email" name="email" type="email" placeholder="jane@company.com" required />
                </div>
                <Field label="Company" name="company" placeholder="Your company name" />
                <div>
                  <label htmlFor="details" className="mb-2 block text-sm font-medium text-foreground">
                    Project Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    required
                    placeholder="Tell us about your product, timeline, and QA needs..."
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  icon={Send}
                  className="w-full sm:w-auto"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </RevealOnScroll>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <RevealOnScroll delay={0.1} className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <ul className="space-y-5">
                {contactDetails.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <detail.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">
                        {detail.label}
                      </p>
                      <p className="text-sm font-semibold text-foreground">{detail.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>

            <RevealOnScroll
              delay={0.18}
              className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface-alt"
            >
              <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
              <div className="relative flex flex-col items-center gap-2 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-secondary text-white shadow-lg shadow-primary/25">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-foreground">Remote-first, global reach</p>
                <p className="max-w-[220px] text-xs text-muted">
                  Serving clients across North America, Europe and Asia-Pacific.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
      />
    </div>
  );
}
