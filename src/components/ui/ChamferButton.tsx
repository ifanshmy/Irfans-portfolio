import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

export function ChamferButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: Props) {
  const isPrimary = variant === "primary";

  const inner = (
    <>
      {/* Chamfered SVG border */}
      <svg
        viewBox="0 0 200 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <polygon
          points="10,1 199,1 199,42 190,51 1,51 1,10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          className={isPrimary ? "text-accent" : "text-border-strong group-hover:text-accent transition-colors duration-150"}
        />
      </svg>

      {/* Left-to-right accent flood */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[2px] origin-left scale-x-0 transition-transform duration-300 ease-[var(--ease-plate)] group-hover:scale-x-100 ${
          isPrimary ? "bg-accent" : "bg-surface-elevated"
        }`}
        style={{
          clipPath: "polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px)",
        }}
      />

      <span
        className={`relative z-10 inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-150 ${
          isPrimary
            ? "text-foreground group-hover:text-background"
            : "text-foreground-soft group-hover:text-foreground"
        }`}
      >
        {children}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  const classes = `group relative inline-flex items-center justify-center select-none ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
