"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageSquare } from "lucide-react";
import { navLinks, site } from "@/content/site";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { CornerBrackets } from "@/components/ui/CornerBrackets";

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

    const subject = encodeURIComponent(`Portfolio Enquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus({
      ok: true,
      text: "Opening your email client with the message pre-filled. You can also copy my address below.",
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({ ok: false, text: `Copy failed — email me directly at ${site.email}` });
    }
  };

  const inputClass =
    "w-full border-b border-border-strong bg-transparent py-3 text-sm text-foreground placeholder:text-foreground-muted/60 transition-colors focus:border-accent focus:outline-none";

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t-2 border-accent bg-background pt-24 pb-12 text-foreground sm:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Left Closing Statement & Direct Channels */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
                05 // Contact
              </p>
            </Reveal>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground"
            >
              <SplitText text="Let's build something" by="words" accentSuffix="." />
            </h2>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-foreground-soft">
                Looking for an engineering collaborator, an interactive 3D web experience, or a
                hardware-to-software prototype? Reach out directly.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2.5 border border-border-strong bg-surface px-4 py-3 font-mono text-xs tracking-[0.12em] uppercase text-foreground-soft transition-colors hover:border-accent hover:text-foreground cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Copied {site.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {site.email}
                  </>
                )}
              </button>

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border-strong bg-surface px-4 py-3 font-mono text-xs tracking-[0.12em] uppercase text-foreground-soft transition-colors hover:border-accent hover:text-accent"
              >
                <MessageSquare className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* Right Static-Ready Contact Form */}
          <Reveal delay={0.14} className="relative bg-surface p-7 sm:p-9 lg:col-span-6">
            <CornerBrackets className="text-accent/75" size={10} />
            <form onSubmit={handleSubmit} className="grid gap-6" noValidate>
              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-foreground-muted">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-foreground-muted">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="grid gap-1.5">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-foreground-muted">
                  Project Brief
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me what you're building, timeline, or role..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass}
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-background transition-colors duration-150 hover:bg-accent-bright cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Compose Email
                </button>
                <span className="font-mono text-[11px] text-foreground-muted">
                  Static GitHub Pages ready
                </span>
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
          </Reveal>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-border-subtle pt-8 sm:flex-row sm:items-center">
          <div className="font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-accent">
                {item.label}
              </Link>
            ))}
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
