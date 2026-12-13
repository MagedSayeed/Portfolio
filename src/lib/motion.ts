import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll scenes run on wide screens. Phones scroll normally, with lighter effects. */
export const media = {
  wide: "(min-width: 821px) and (prefers-reduced-motion: no-preference)",
  phone: "(max-width: 820px) and (prefers-reduced-motion: no-preference)",
} as const;

/** How long, in seconds, a scene takes to catch up with the scroll position. */
export const scrub = 0.45;

export const clamp = gsap.utils.clamp;
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** A soft start and a soft end. */
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** How far `value` has moved from `start` to `end`, softened, from 0 to 1. */
export const progress = (value: number, start: number, end: number) =>
  smooth(clamp(0, 1, (value - start) / (end - start)));

export { gsap, ScrollTrigger, useGSAP };
