"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { portfolio, type SocialLink } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { useToast } from "@/components/Toast";
import { MagneticButton } from "@/components/MagneticButton";
import { appleTween } from "@/lib/motion";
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
        mailto?: string;
        provider?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        if (data?.mailto) {
          window.location.href = data.mailto;
          toast("Opening your email app to finish sending");
          return;
        }
        throw new Error(data?.error || "Could not send message");
      }

      if (data.provider === "mailto" && data.mailto) {
        window.location.href = data.mailto;
        setSubmitted(true);
        setValues({ name: "", email: "", message: "" });
        toast(`Opening mail to ${portfolio.email}`);
        return;
      }

      setSubmitted(true);
      setValues({ name: "", email: "", message: "" });
      toast(`Message sent to ${portfolio.email}`);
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
      className="site-section relative overflow-hidden border-t border-border"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-[110px]"
      />
      <div className="site-shell relative">
        <SectionHeading
          eyebrow="Contact"
          title="Start a conversation"
          description={portfolio.contactBlurb}
        />
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={appleTween(0.8)}
            className="apple-card space-y-5 rounded-[2rem] border border-border bg-elevated/40 p-6 sm:p-8"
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
                className="mt-2 w-full resize-y rounded-apple-sm border border-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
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

            <MagneticButton
              type="submit"
              disabled={submitting}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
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
            </MagneticButton>
          </motion.form>

          <motion.aside
            initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              ...appleTween(0.8),
              delay: prefersReducedMotion ? 0 : 0.08,
            }}
            className="apple-card flex min-w-0 flex-col justify-between rounded-[2rem] border border-border bg-elevated/25 p-6 sm:p-8"
          >
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                About
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {portfolio.bio[0]}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {portfolio.bio[1]}
              </p>
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-border pt-5 text-sm">
                <dt className="text-muted">Current role</dt>
                <dd className="font-medium text-foreground">{portfolio.role}</dd>
                <dt className="text-muted">Base</dt>
                <dd className="font-medium text-foreground">{portfolio.location}</dd>
                <dt className="text-muted">Focus</dt>
                <dd className="font-medium text-foreground">{portfolio.focusLine}</dd>
              </dl>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                Direct links
              </h3>
              <ul className="mt-4 space-y-2">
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
        className="mt-2 w-full rounded-apple-sm border border-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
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
        className="grid grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-3 rounded-apple-sm border border-transparent px-3 py-3 text-sm text-foreground transition hover:border-border hover:bg-background/40 hover:text-accent"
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
