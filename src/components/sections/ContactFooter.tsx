"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Copy, Mail } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";

function GmailIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.97 1.97 0 1 0 5.25 7.44A1.97 1.97 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.03 13.05 12.7 13.15 12.46C13.42 11.8 14.03 11.12 15.06 11.12C16.4 11.12 17.07 12.14 17.07 13.63V19.5H20.44V13.02Z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.75 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.8 13.46 3.8 11.91C3.8 7.37 7.5 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.57 13.99C16.32 13.87 15.1 13.27 14.87 13.19C14.65 13.1 14.48 13.06 14.32 13.31C14.15 13.56 13.68 14.12 13.53 14.28C13.39 14.45 13.24 14.47 13 14.35C12.75 14.22 11.95 13.96 11 13.12C10.26 12.46 9.76 11.64 9.62 11.4C9.48 11.15 9.61 11.02 9.73 10.9C9.84 10.79 9.98 10.61 10.1 10.46C10.22 10.32 10.27 10.21 10.35 10.05C10.43 9.88 10.39 9.74 10.33 9.62C10.27 9.49 9.78 8.28 9.57 7.79C9.37 7.31 9.17 7.38 9.02 7.37H8.55C8.38 7.37 8.12 7.43 7.89 7.68C7.66 7.93 7.03 8.53 7.03 9.74C7.03 10.95 7.91 12.12 8.03 12.29C8.16 12.45 9.76 14.93 12.22 15.99C12.81 16.25 13.26 16.4 13.62 16.51C14.21 16.7 14.74 16.67 15.17 16.61C15.64 16.54 16.63 16.01 16.84 15.43C17.05 14.86 17.05 14.37 16.98 14.26C16.92 14.16 16.82 14.11 16.57 13.99Z" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.62 8.84 21.97C9.34 22.06 9.52 21.75 9.52 21.48C9.52 21.24 9.51 20.43 9.51 19.58C6.73 20.2 6.14 18.21 6.14 18.21C5.69 17.03 5.03 16.72 5.03 16.72C4.12 16.09 5.1 16.1 5.1 16.1C6.1 16.17 6.63 17.16 6.63 17.16C7.52 18.73 8.97 18.28 9.54 18.02C9.63 17.36 9.89 16.9 10.18 16.65C7.96 16.39 5.62 15.51 5.62 11.58C5.62 10.46 6.01 9.55 6.65 8.83C6.55 8.57 6.2 7.53 6.75 6.12C6.75 6.12 7.59 5.84 9.5 7.17C10.3 6.94 11.15 6.83 12 6.83C12.85 6.83 13.7 6.94 14.5 7.17C16.41 5.84 17.25 6.12 17.25 6.12C17.8 7.53 17.45 8.57 17.35 8.83C17.99 9.55 18.38 10.46 18.38 11.58C18.38 15.52 16.04 16.39 13.81 16.64C14.17 16.96 14.49 17.59 14.49 18.55C14.49 19.93 14.48 21.04 14.48 21.48C14.48 21.75 14.66 22.07 15.17 21.97C19.14 20.62 22 16.78 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

const CONTACT_CHANNELS = [
  {
    label: "Gmail",
    sub: site.email,
    href: `mailto:${site.email}`,
    icon: GmailIcon,
    external: false,
  },
  {
    label: "LinkedIn",
    sub: "in/irfansyahminorazman",
    href: site.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "WhatsApp",
    sub: "+60 19-788 1403",
    href: site.whatsapp,
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: "GitHub",
    sub: "github.com/ifanshmy",
    href: site.github,
    icon: GitHubIcon,
    external: true,
  },
] as const;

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
              Actively seeking a practical Mechanical Engineering / IoT internship (27 July – 2 Oct
              2026) and open to collaborative builds.
            </p>

            {/* 4 Contact Channels with Recognizable Icons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface-elevated p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-foreground transition-colors group-hover:bg-accent group-hover:text-background">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="block truncate text-[11px] text-foreground-muted">
                        {item.sub}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={copyEmail}
                className="link-underline text-xs font-medium text-foreground-muted hover:text-foreground cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Copied {site.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Copy email address
                  </>
                )}
              </button>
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
                  placeholder="Share a short note about an internship, project, or collaboration..."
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
            © {new Date().getFullYear()} {site.fullName} · {site.location}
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
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-accent cursor-pointer"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
