"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "react-error-boundary";
import type { HeroModelMode } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function FallbackSurface() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-dark-surface bg-[radial-gradient(circle_at_72%_48%,rgba(200,125,75,0.16),transparent_55%)]"
    />
  );
}

export function HeroCanvas({
  mode,
  onReady,
}: {
  mode: HeroModelMode;
  onReady: () => void;
}) {
  return (
    <ErrorBoundary fallback={<FallbackSurface />}>
      <HeroScene mode={mode} onReady={onReady} />
    </ErrorBoundary>
  );
}
