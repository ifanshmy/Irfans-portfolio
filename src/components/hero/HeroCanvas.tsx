"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "react-error-boundary";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function FallbackSurface() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(150,97,59,0.12),transparent_55%)]"
    />
  );
}

export function HeroCanvas() {
  return (
    <ErrorBoundary fallback={<FallbackSurface />}>
      <HeroScene />
    </ErrorBoundary>
  );
}
