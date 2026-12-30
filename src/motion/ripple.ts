import type { MouseEvent } from 'react';
import { EASE, prefersReduced } from './core';

export function ripple(e: MouseEvent<HTMLElement>) {
  if (prefersReduced()) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const size = Math.max(box.width, box.height) * 2.2;
  // Keyboard activation reports 0,0: start from the centre instead.
  const x = e.detail === 0 ? box.width / 2 : e.clientX - box.left;
  const y = e.detail === 0 ? box.height / 2 : e.clientY - box.top;
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
  el.append(dot);
  dot.animate([{ transform: 'scale(0)', opacity: 0.35 }, { transform: 'scale(1)', opacity: 0 }], { duration: 700, easing: EASE }).onfinish = () => dot.remove();
}
