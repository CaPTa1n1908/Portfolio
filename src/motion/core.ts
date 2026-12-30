import type { CSSProperties } from 'react';

export const EASE = 'cubic-bezier(.22,1,.36,1)';
export const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Typed helper for passing CSS custom properties through `style`. */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;

/** Runs a frame callback only while the element is on screen. Returns a cleanup. */
export function loopWhileVisible(el: Element, frame: (time: number) => void) {
  let id = 0;
  const tick = (time: number) => {
    frame(time);
    id = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id);
    if (entry.isIntersecting) id = requestAnimationFrame(tick);
  });
  io.observe(el);
  return () => {
    io.disconnect();
    cancelAnimationFrame(id);
  };
}
