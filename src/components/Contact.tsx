"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2, Mail, Send } from "lucide-react";
import { portfolio, type SocialLink } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { useToast } from "@/components/Toast";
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
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitting(false);
    setSubmitted(true);
    setValues({ name: "", email: "", message: "" });
    toast("Message sent — I'll get back to you soon");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk"
          description={portfolio.contactBlurb}
        />
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={
              prefersReducedMotion
                ? false
                : { y: 16, opacity: 0, filter: "blur(5px)" }
            }
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="space-y-5"
          >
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
                className="mt-2 w-full resize-y border border-border bg-elevated/60 px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent"
                placeholder="Tell me about a product, collaboration, or problem…"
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
              className="inline-flex h-12 items-center justify-center gap-2 bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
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
            initial={
              prefersReducedMotion
                ? false
                : { y: 16, opacity: 0, filter: "blur(5px)" }
            }
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p className="text-sm leading-relaxed text-muted">
              {portfolio.bio[0]}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {portfolio.bio[1]}
            </p>

            <h3 className="font-display mt-10 text-lg font-semibold text-foreground">
              Direct links
            </h3>
            <ul className="mt-5 space-y-1">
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
        className="mt-2 w-full border border-border bg-elevated/60 px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent"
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
        className="flex items-center gap-3 py-3 text-sm text-foreground transition hover:text-accent"
      >
        <Icon className="size-4 shrink-0" aria-hidden />
        <span>{social.label}</span>
        <span className="ml-auto truncate font-mono text-xs text-muted">
          {social.icon === "email"
            ? portfolio.email
            : social.href.replace(/^https?:\/\//, "")}
        </span>
      </a>
    </li>
  );
}
