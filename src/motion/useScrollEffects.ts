import { useEffect } from 'react';
import { prefersReduced } from './core';

/**
 * Page-wide scroll behaviour, driven by data attributes:
 *  data-reveal    gets data-in once, when scrolled into view
 *  data-loop      gets data-running only while visible (pauses CSS loops)
 *  data-parallax  drifts vertically by the given factor
 *  data-progress  scaleX follows page progress
 */
export function useScrollEffects(ready: boolean) {
  useEffect(() => {
    if (!ready) return;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = '';
          reveal.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

    const loops = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).toggleAttribute('data-running', e.isIntersecting);
    });
    document.querySelectorAll('[data-loop]').forEach((el) => loops.observe(el));

    const parallax = prefersReduced() ? [] : [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
    const bar = document.querySelector<HTMLElement>('[data-progress]');
    let queued = 0;
    const update = () => {
      queued = 0;
      const vh = innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const boxes = parallax.map((el) => el.parentElement!.getBoundingClientRect());
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      parallax.forEach((el, i) => {
        const box = boxes[i];
        if (box.bottom < -100 || box.top > vh + 100) return;
        const offset = box.top + box.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(offset * Number(el.dataset.parallax)).toFixed(1)}px, 0)`;
      });
    };
    const request = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    return () => {
      reveal.disconnect();
      loops.disconnect();
      cancelAnimationFrame(queued);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, [ready]);
}
