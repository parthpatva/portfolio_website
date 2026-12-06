"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { portfolio, type SocialLink } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { useToast } from "@/components/Toast";
import { calmTween } from "@/lib/motion";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/SocialIcons";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: XIcon,
  email: Mail,
} as const;

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email";
  }
  if (!values.message.trim()) {
    errors.message = "Message is required";
  } else if (values.message.trim().length < 12) {
    errors.message = "Please share a bit more detail";
  }
  return errors;
}

export function Contact() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const form = e.currentTarget as HTMLFormElement;
      const honeypot = (
        form.elements.namedItem("company") as HTMLInputElement | null
      )?.value;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
          company: honeypot ?? "",
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Could not send message");
      }

      setSubmitted(true);
      setValues({ name: "", email: "", message: "" });
      toast("Message sent — I'll get it in my inbox");
    } catch (err) {
      toast(
        err instanceof Error
          ? err.message
          : "Could not send — try emailing me directly",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description={portfolio.contactBlurb}
          headingId="contact-heading"
          tone={3}
        />

        <div className="site-grid">
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={calmTween(0.4)}
            className="col-span-12 space-y-3 lg:col-span-6"
          >
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                id="name"
                label="Name"
                error={errors.name}
                value={values.name}
                onChange={(name) => setValues((v) => ({ ...v, name }))}
                autoComplete="name"
              />
              <Field
                id="email"
                label="Email"
                type="email"
                error={errors.email}
                value={values.email}
                onChange={(email) => setValues((v) => ({ ...v, email }))}
                autoComplete="email"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) =>
                  setValues((v) => ({ ...v, message: e.target.value }))
                }
                className="mt-2 w-full resize-y rounded-soft-md border border-border bg-elevated px-4 py-3 text-base text-foreground outline-none placeholder:text-muted focus:border-accent"
                placeholder="Context on the product, collaboration, or technical problem…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button type="submit" disabled={submitting} className="btn-accent">
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="size-4" aria-hidden />
                  {submitted ? "Send another message" : "Send message"}
                </>
              )}
            </button>
          </motion.form>

          <motion.aside
            initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              ...calmTween(0.4),
              delay: prefersReducedMotion ? 0 : 0.06,
            }}
            className="col-span-12 lg:col-span-6 lg:border-l lg:border-border lg:pl-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              At a glance
            </p>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="text-sm text-muted">Current role</dt>
                <dd className="mt-1 text-base font-medium text-foreground">
                  {portfolio.role}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Base</dt>
                <dd className="mt-1 text-base font-medium text-foreground">
                  {portfolio.location}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted">
              Direct links
            </p>
            <ul className="mt-2.5 space-y-2">
              {portfolio.socials.map((social) => (
                <SocialItem key={social.href} social={social} />
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-soft-md border border-border bg-elevated px-4 py-3 text-base text-foreground outline-none placeholder:text-muted focus:border-accent"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SocialItem({ social }: { social: SocialLink }) {
  const Icon = iconMap[social.icon];
  return (
    <li className="flex items-center justify-between gap-4">
      <span className="inline-flex items-center gap-2 text-sm text-muted">
        <Icon className="size-3.5" aria-hidden />
        {social.label}
      </span>
      <a
        href={social.href}
        target={social.icon === "email" ? undefined : "_blank"}
        rel={social.icon === "email" ? undefined : "noopener noreferrer"}
        className="truncate text-sm font-medium text-foreground hover:text-accent"
      >
        {social.icon === "email"
          ? portfolio.email
          : social.href.replace(/^https?:\/\//, "")}
      </a>
    </li>
  );
}
