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
      className="site-section relative border-t border-border"
    >
      <div className="site-shell relative">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description={portfolio.contactBlurb}
          headingId="contact-heading"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={prefersReducedMotion ? false : { y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={calmTween(0.35)}
            className="space-y-5"
          >
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <div className="grid gap-5 sm:grid-cols-2">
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
                className="mt-2 w-full resize-y rounded-sm border border-border bg-elevated px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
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

            <button
              type="submit"
              disabled={submitting}
              className="btn-accent"
            >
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
            className="flex min-w-0 flex-col justify-between border-t border-dashed border-border pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0"
          >
            <div>
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                At a glance
              </h3>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Current role</dt>
                <dd className="font-medium text-foreground">{portfolio.role}</dd>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Base</dt>
                <dd className="font-medium text-foreground">{portfolio.location}</dd>
              </dl>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                Direct links
              </h3>
              <ul className="mt-4 space-y-1">
                {portfolio.socials.map((social) => (
                  <SocialItem key={social.href} social={social} />
                ))}
              </ul>
            </div>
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
        className="mt-2 w-full rounded-sm border border-border bg-elevated px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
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
    <li>
      <a
        href={social.href}
        target={social.icon === "email" ? undefined : "_blank"}
        rel={social.icon === "email" ? undefined : "noopener noreferrer"}
        className="grid grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-3 px-1 py-2.5 text-sm text-foreground transition hover:text-accent"
      >
        <Icon className="size-4 shrink-0" aria-hidden />
        <span>{social.label}</span>
        <span className="truncate text-xs text-muted">
          {social.icon === "email"
            ? portfolio.email
            : social.href.replace(/^https?:\/\//, "")}
        </span>
      </a>
    </li>
  );
}
