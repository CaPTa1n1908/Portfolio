import { useEffect, useRef } from 'react';
import { useLang } from '../i18n';
import { hasFinePointer, prefersReduced } from '../motion/core';

/** Dot and trailing ring. Grows over links and becomes a "View" disc over projects. */
export function Cursor() {
  const { copy } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const ring = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReduced()) return;
    const html = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, frame = 0, shown = false;

    const draw = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.current!.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      // Stop the loop as soon as the ring has caught up.
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(draw) : 0;
    };
    const setMode = (target: Element | null) => {
      root.current!.dataset.mode = target?.closest('input, textarea')
        ? 'text'
        : target?.closest('[data-cursor="view"]')
          ? 'view'
          : target?.closest('a, button')
            ? 'link'
            : '';
    };
    // Content can change under a still pointer (scrolling, a dialog opening).
    let recheck = 0;
    const refresh = () => {
      clearTimeout(recheck);
      recheck = window.setTimeout(() => shown && setMode(document.elementFromPoint(x, y)), 60);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        html.classList.add('has-cursor');
      }
      dot.current!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!frame) frame = requestAnimationFrame(draw);
      setMode(e.target as Element);
    };
    const leave = () => {
      shown = false;
      html.classList.remove('has-cursor');
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('click', refresh);
    addEventListener('keyup', refresh);
    addEventListener('scroll', refresh, { passive: true, capture: true });
    html.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(recheck);
      removeEventListener('click', refresh);
      removeEventListener('keyup', refresh);
      removeEventListener('scroll', refresh, { capture: true });
      removeEventListener('pointermove', move);
      html.removeEventListener('pointerleave', leave);
      leave();
    };
  }, []);

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <span className="cursor-ring" ref={ring}><span>{copy.view}</span></span>
      <span className="cursor-dot" ref={dot}><span /></span>
    </div>
  );
}
