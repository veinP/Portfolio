"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "gmail_opened" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const gmailComposeBase = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.email
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.prompt("Copy email address:", siteConfig.email);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please add a short subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please write a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (formspreeEndpoint) {
      setStatus("submitting");
      setStatusMessage("");
      try {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error("Submission failed");
        }

        setStatus("sent");
        setStatusMessage(
          "Thank you! Your message has been delivered. I will get back to you soon."
        );
        setForm({ name: "", email: "", subject: "", message: "" });
      } catch {
        setStatus("error");
        setStatusMessage(
          `We couldn't submit the form right now. Please email me directly at ${siteConfig.email}.`
        );
      }
      return;
    }

    // Honest, functional fallback when no backend endpoint is configured:
    // opens Gmail Compose in a new tab with a pre-filled draft.
    const bodyText = `Hi Vein,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    const gmailUrl = `${gmailComposeBase}&su=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setStatus("gmail_opened");
    setStatusMessage(
      `Opened Gmail in a new tab with your message addressed to ${siteConfig.email}. Click Send in Gmail to complete delivery.`
    );
  };

  const linkedIn = siteConfig.socials.find((s) => s.name === "LinkedIn");
  const github = siteConfig.socials.find((s) => s.name === "GitHub");

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-charcoal py-20 text-offwhite sm:py-24"
    >
      {/* Mustard Yellow Geometric Decorative Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-52 w-52 rounded-sm bg-mustard/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-sm border-[14px] border-mustard/25"
      />
      <div
        aria-hidden="true"
        className="editorial-dot-grid-light pointer-events-none absolute top-10 left-8 h-24 w-24 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left CTA Banner Content */}
          <Reveal className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[2.5px] w-7 bg-mustard" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.22em] text-mustard uppercase">
                GET IN TOUCH
              </span>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-offwhite sm:text-5xl">
              {siteConfig.contact.heading}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-offwhite/75 sm:text-lg">
              {siteConfig.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                aria-expanded={showForm}
                aria-controls="contact-inquiry-form"
                className="inline-flex items-center gap-2 rounded-sm bg-mustard px-6 py-3.5 text-sm font-bold text-charcoal transition-colors hover:bg-mustard-hover"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{showForm ? "Hide Message Form" : siteConfig.contact.primaryCta}</span>
              </button>

              <a
                href={gmailComposeBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-offwhite/25 px-6 py-3.5 text-sm font-semibold text-offwhite transition-colors hover:border-mustard hover:text-mustard"
              >
                <span>Email via Gmail</span>
              </a>
            </div>
          </Reveal>

          {/* Right Direct Contact Details */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-sm border border-offwhite/12 bg-charcoal-soft/75 p-6 sm:p-7">
              <h3 className="text-xs font-bold tracking-[0.2em] text-mustard uppercase">
                Contact Details
              </h3>

              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-mustard"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs text-offwhite/55">Email</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={gmailComposeBase}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-offwhite transition-colors hover:text-mustard"
                      >
                        {siteConfig.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-sm border border-offwhite/20 px-2 py-0.5 text-[11px] font-semibold text-offwhite/80 transition-colors hover:border-mustard hover:text-mustard"
                        aria-label="Copy email address"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                {linkedIn && (
                  <li className="flex items-start gap-3">
                    <LinkedInIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-mustard"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-offwhite/55">LinkedIn</p>
                      <a
                        href={linkedIn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-offwhite transition-colors hover:text-mustard"
                      >
                        {linkedIn.handle}
                      </a>
                    </div>
                  </li>
                )}

                {github && (
                  <li className="flex items-start gap-3">
                    <GitHubIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-mustard"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-offwhite/55">GitHub</p>
                      <a
                        href={github.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-offwhite transition-colors hover:text-mustard"
                      >
                        {github.handle}
                      </a>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-mustard"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-offwhite/55">Location</p>
                    <p className="font-medium text-offwhite">
                      {siteConfig.location}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Expandable Validated Contact Form */}
        {showForm && (
          <div
            id="contact-inquiry-form"
            className="mt-10 rounded-sm border border-offwhite/15 bg-offwhite p-6 text-charcoal sm:p-8"
          >
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-charcoal/10 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-charcoal">
                  Send a Message
                </h3>
                <p className="text-xs text-muted">
                  {formspreeEndpoint
                    ? "Your inquiry will be sent directly to Vein."
                    : "Validates your message and prepares an email draft in your mail client."}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold tracking-wider text-charcoal uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-sm border border-charcoal/20 bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:border-charcoal focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold tracking-wider text-charcoal uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-sm border border-charcoal/20 bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:border-charcoal focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold tracking-wider text-charcoal uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="mt-2 w-full rounded-sm border border-charcoal/20 bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:border-charcoal focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-wider text-charcoal uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about the internship role, team, or collaboration..."
                  className="mt-2 w-full rounded-sm border border-charcoal/20 bg-surface px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted/60 focus:border-charcoal focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-sm border p-3.5 text-xs font-medium ${
                    status === "error"
                      ? "border-red-300 bg-red-50 text-red-800"
                      : "border-charcoal/20 bg-mustard/20 text-charcoal"
                  }`}
                >
                  {status === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-sm bg-mustard px-6 py-3 text-sm font-bold text-charcoal transition-colors hover:bg-mustard-hover disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "submitting"
                    ? "Sending..."
                    : formspreeEndpoint
                      ? "Send Message"
                      : "Compose in Gmail"}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
