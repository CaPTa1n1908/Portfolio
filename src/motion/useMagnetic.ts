import { useEffect, type RefObject } from 'react';
import { hasFinePointer, prefersReduced } from './core';

/** Pulls an element gently towards the pointer. */
export function useMagnetic(ref: RefObject<HTMLElement | null>, enabled = true, strength = 0.24) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !hasFinePointer() || prefersReduced()) return;
    let box: DOMRect;
    const enter = () => {
      box = el.getBoundingClientRect();
    };
    const move = (e: PointerEvent) => {
      if (!box) enter();
      const x = (e.clientX - box.left - box.width / 2) * strength;
      const y = (e.clientY - box.top - box.height / 2) * strength;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const leave = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, enabled, strength]);
}
