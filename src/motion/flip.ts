import { flushSync } from 'react-dom';
import { EASE, prefersReduced } from './core';

/** FLIP: measure, apply the state change, then animate items from where they were. */
export function flip(container: HTMLElement, change: () => void) {
  const items = [...container.children] as HTMLElement[];
  const before = new Map(items.filter((el) => !el.hidden).map((el) => [el, el.getBoundingClientRect()]));
  flushSync(change);
  const reduced = prefersReduced();
  items
    .filter((el) => !el.hidden)
    .forEach((el, i) => {
      const from = before.get(el);
      const timing = { duration: 650, delay: i * 60, easing: EASE, fill: 'backwards' as const };
      if (!from || reduced) {
        if (!from) el.animate([{ opacity: 0, transform: reduced ? 'none' : 'scale(.96)' }, { opacity: 1, transform: 'none' }], timing);
        return;
      }
      const to = el.getBoundingClientRect();
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], timing);
    });
}
