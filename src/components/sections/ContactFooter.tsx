"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";

export function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail.includes("@") || trimmedMessage.length < 10) {
      setStatus({
        ok: false,
        text: "Please enter your name, a valid email address, and a message of at least 10 characters.",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus({
      ok: true,
      text: "Opening your email client with your message ready to send.",
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({ ok: false, text: `Email me directly at ${site.email}` });
    }
  };

  const fieldClass =
    "w-full rounded-xl border border-border-subtle bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/60 transition-colors focus:border-foreground focus:outline-none";

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t-2 border-accent bg-background pt-24 pb-12 text-foreground sm:pt-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-accent">Contact</p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] text-foreground"
            >
              <SplitText text="Let's build something thoughtful" by="words" accentSuffix="." />
            </h2>

            <p className="mt-5 max-w-[44ch] font-body text-base leading-relaxed text-foreground-muted">
              Open for mechanical and software engineering internships, hardware prototypes, and
              clean web collaborations.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="btn-secondary cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                    {site.email}
                  </>
                )}
              </button>

              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-border-subtle bg-surface-elevated p-7 sm:p-9 lg:col-span-7">
            <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-xs font-medium text-foreground-soft">Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-xs font-medium text-foreground-soft">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-xs font-medium text-foreground-soft">Message</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Share a short note about your project or role..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={fieldClass}
                />
              </label>

              <div className="pt-1">
                <button type="submit" className="btn-primary cursor-pointer">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send message
                </button>
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-sm ${status.ok ? "text-accent" : "text-foreground-soft"}`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-border-subtle pt-8 text-sm text-foreground-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
