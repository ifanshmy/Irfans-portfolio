"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "react-error-boundary";
import type { HeroModelMode } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function FallbackGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-background bg-cad-grid opacity-70"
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
    <ErrorBoundary fallback={<FallbackGrid />}>
      <HeroScene mode={mode} onReady={onReady} />
    </ErrorBoundary>
  );
}
