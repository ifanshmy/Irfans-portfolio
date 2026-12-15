"use client";

import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

function LenisSync() {
  const pathname = usePathname();

  // Keep GSAP ScrollTrigger perfectly synced with every Lenis scroll tick
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  // Reset scroll cleanly when navigating between routes (unless hash anchor)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        smoothWheel: true,
        lerp: 0.1,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }}
    >
      <LenisSync />
      {children}
    </ReactLenis>
  );
}
