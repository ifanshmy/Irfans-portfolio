export const FRAME = 1440;
export const px = (v: number) => `${((v / FRAME) * 100).toFixed(4)}cqw`;
export const typeScale = (v: number) => `max(${px(v)}, var(--type-min, 0px))`;
