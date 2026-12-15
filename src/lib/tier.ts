export type DeviceTier = {
  name: "mobile" | "tablet" | "desktop";
  maxDpr: number;
  antialias: boolean;
  interactive: boolean;
  reduced: boolean;
};

export function getTier(): DeviceTier {
  if (typeof window === "undefined") {
    return {
      name: "desktop",
      maxDpr: 1.5,
      antialias: true,
      interactive: true,
      reduced: false,
    };
  }
  const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const w = window.innerWidth;
  const name =
    w < 768 || (coarse && w < 1024)
      ? "mobile"
      : coarse || w < 1280
        ? "tablet"
        : "desktop";

  return {
    name,
    maxDpr: name === "mobile" ? 1 : name === "tablet" ? 1.25 : 1.5,
    antialias: name === "desktop",
    interactive: name !== "mobile",
    reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}
