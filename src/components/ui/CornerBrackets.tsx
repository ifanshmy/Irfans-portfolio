export function CornerBrackets({
  className = "text-accent",
  size = 10,
}: {
  className?: string;
  size?: number;
}) {
  const path = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="block"
    >
      <path d="M1 11V1H11" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );

  return (
    <span className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span className="absolute top-0 left-0">{path}</span>
      <span className="absolute top-0 right-0 rotate-90">{path}</span>
      <span className="absolute right-0 bottom-0 rotate-180">{path}</span>
      <span className="absolute bottom-0 left-0 -rotate-90">{path}</span>
    </span>
  );
}
