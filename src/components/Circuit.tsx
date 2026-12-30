import { useEffect, useRef } from 'react';
import { prefersReduced } from '../motion/core';

type Point = [number, number];
type Box = [left: number, top: number, right: number, bottom: number];
interface Trace { points: Point[]; length: number; top: number; bottom: number; bus: boolean; warm: boolean; speed: number; offset: number }

/** A comet is a chain of short links, so it bends around corners. Sizes match .comet in the stylesheet. */
const LINKS = 3;
const LINK = 16;
/** Height of one piece of a bus: two periods of the .stream pattern. */
const PIECE = 1280;
/** Traces route around these, the way they do around parts on a real board. */
const PARTS = '.hero-content > *, .code, .section-heading h2, .portrait, .about-text > *, .filters, .project:not([hidden]), .skill-group > *, .marquee, .timeline, .cv-grid > *, .contact-side, .contact-main, .footer-row > *';
const HEADINGS: Point[] = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]];

/** Small seeded generator, so the board looks the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Layout position inside the page. Ignores transforms, so reveal animations don't shift it. */
function boxOf(el: HTMLElement, page: HTMLElement, pad: number): Box {
  let x = 0;
  let y = 0;
  for (let node: HTMLElement | null = el; node && node !== page; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return [x - pad, y - pad, x + el.offsetWidth + pad, y + el.offsetHeight + pad];
}

/** Strength of the board at a depth from 0 (top of the page) to 1 (bottom). */
const strength = (depth: number) => 1 - 0.65 * Math.min(1, Math.max(0, depth));

function route(width: number, height: number, parts: Box[]): Trace[] {
  const random = seeded(1908);
  const edge = width < 700 ? 9 : 22;
  const cols = Math.max(4, Math.round((width - edge * 2) / (width < 700 ? 36 : 44)));
  const cell = (width - edge * 2) / cols;
  const rows = Math.floor((height - 8) / cell);
  const place = (col: number, row: number): Point => [edge + col * cell, row * cell];
  const used = new Set<string>();
  const blocked = new Set<string>();
  for (const [left, top, right, bottom] of parts) {
    for (let row = Math.ceil(top / cell); row * cell <= bottom; row++) {
      for (let col = Math.max(0, Math.ceil((left - edge) / cell)); col <= cols && edge + col * cell <= right; col++) blocked.add(`${col},${row}`);
    }
  }

  const traces: Trace[] = [];
  const walk = (col: number, row: number, base: number, steps: number, least: number, range: [number, number], bus = false) => {
    const taken = [`${col},${row}`];
    const points = [place(col, row)];
    const free = (turn: number) => {
      const [dx, dy] = HEADINGS[(base + turn + 8) % 8];
      const c = col + dx;
      const r = row + dy;
      if (c < range[0] || c > range[1] || r < 2 || r > rows) return false;
      if (used.has(`${c},${r}`) || (!bus && blocked.has(`${c},${r}`))) return false;
      // Two diagonals may not cross either.
      return !(dx && dy) || !used.has(`${col + dx / 2},${row + dy / 2}`);
    };
    let turn = 0;
    for (let i = 0; i < steps; i++) {
      const side = random() < 0.5 ? 1 : -1;
      const wish = turn && random() < 0.5 ? [turn, 0, -turn] : random() < 0.16 ? [side, 0, -side] : [0, side, -side];
      const next = wish.find(free);
      if (next === undefined) break;
      const [dx, dy] = HEADINGS[(base + next + 8) % 8];
      if (dx && dy) taken.push(`${col + dx / 2},${row + dy / 2}`);
      col += dx;
      row += dy;
      turn = next;
      taken.push(`${col},${row}`);
      points.push(place(col, row));
    }
    if (points.length < least) return;
    taken.forEach((key) => used.add(key));
    const ys = points.map((p) => p[1]);
    traces.push({
      points, bus, top: Math.min(...ys), bottom: Math.max(...ys),
      length: points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0), 0),
      warm: random() < 0.2, speed: 80 + random() * 80, offset: random(),
    });
  };

  // Two buses run the full height of the page, one along each side.
  walk(0, 2, 0, Infinity, 5, [0, 0], true);
  walk(cols, 2, 0, Infinity, 5, [cols, cols], true);

  const starts: Point[] = [];
  for (let row = 2; row <= rows; row++) for (let col = 0; col <= cols; col++) if (!blocked.has(`${col},${row}`)) starts.push([col, row]);
  for (let i = Math.round(starts.length * 0.24); i > 0; i--) {
    const [col, row] = starts[Math.floor(random() * starts.length)];
    // Dense around the hero, then fewer and fewer traces on the way down.
    if (random() > (1 - row / rows) ** 1.8 || used.has(`${col},${row}`)) continue;
    walk(col, row, Math.floor(random() * 4) * 2, 6 + Math.floor(random() * 18), 5, [0, cols]);
  }
  return traces;
}

/**
 * Keyframes for one link of a comet. Both of its ends stay on the trace, and each link starts
 * where the one ahead of it stops, so the whole comet folds around every corner.
 */
function flight({ points, length }: Trace, cycle: number, link: number): Keyframe[] {
  const marks = [0];
  for (let i = 1; i < points.length; i++) marks.push(marks[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const at = (distance: number): Point => {
    const d = Math.min(length, Math.max(0, distance));
    let i = 1;
    while (i < marks.length - 1 && marks[i] < d) i++;
    const t = (d - marks[i - 1]) / (marks[i] - marks[i - 1] || 1);
    return [points[i - 1][0] + (points[i][0] - points[i - 1][0]) * t, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * t];
  };

  // The line only changes direction at its points, so those are the moments that need a keyframe:
  // from when the front of the link gets there until its back has passed.
  const lag = link * LINK;
  const moments = [...new Set([0, ...marks.flatMap((m) => [0, 0.25, 0.5, 0.75, 1].map((part) => m + lag + part * LINK)), cycle])].sort((a, b) => a - b);
  let angle = Math.atan2(points[1][1] - points[0][1], points[1][0] - points[0][0]);
  return moments.map((moment) => {
    const [x, y] = at(moment - lag);
    const [backX, backY] = at(moment - lag - LINK);
    const size = Math.hypot(x - backX, y - backY);
    // Keep the last direction while the link is folded up in a node, and always turn the short way.
    if (size > 0.01) angle += Math.atan2(Math.sin(Math.atan2(y - backY, x - backX) - angle), Math.cos(Math.atan2(y - backY, x - backX) - angle));
    return { transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${angle.toFixed(4)}rad) scaleX(${(size && (size + 0.5) / LINK).toFixed(3)})`, offset: Math.min(1, moment / cycle) };
  });
}

/**
 * Circuit traces behind the whole page. The board is a static SVG and the signals are tiny
 * elements moved by transform animations, so nothing is redrawn while they travel.
 */
export function Circuit() {
  const root = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGPathElement>(null);
  const nodes = useRef<SVGPathElement>(null);
  const shade = useRef<SVGLinearGradientElement>(null);
  const signals = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current!.parentElement!;
    const still = prefersReduced();
    let comets: { top: number; bottom: number; el: HTMLElement; motions: Animation[] }[] = [];

    // Only comets near the viewport exist for the compositor.
    let frame = 0;
    const cull = () => {
      frame = 0;
      const from = scrollY - 300;
      const to = scrollY + innerHeight + 300;
      for (const c of comets) {
        const near = c.bottom > from && c.top < to;
        if (near !== c.el.hidden) continue;
        c.el.hidden = !near;
        c.motions.forEach((m) => (near ? m.play() : m.pause()));
      }
    };
    const onScroll = () => { frame ||= requestAnimationFrame(cull); };

    const build = () => {
      const width = page.clientWidth;
      const height = page.offsetHeight;
      const parts = [...page.querySelectorAll<HTMLElement>(PARTS)].map((el) => boxOf(el, page, width < 700 ? 7 : 14));
      const deepFrom = boxOf(page.querySelector<HTMLElement>('.contact')!, page, 0)[1];
      const traces = route(width, height, parts);
      lines.current!.setAttribute('d', traces.map((t) => 'M' + t.points.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')).join(''));
      nodes.current!.setAttribute('d', traces.flatMap((t) => [t.points[0], t.points[t.points.length - 1]]).map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join(''));
      shade.current!.setAttribute('y2', String(height));
      [0, deepFrom / height, deepFrom / height, 1].forEach((depth, i) => {
        const stop = shade.current!.children[i];
        stop.setAttribute('offset', String(depth));
        stop.setAttribute('stop-opacity', String(strength(depth)));
      });
      if (still) return;

      comets.forEach((c) => c.motions.forEach((m) => m.cancel()));
      comets = [];
      signals.current!.replaceChildren(...traces.flatMap((t) => {
        if (t.bus) {
          // Stacked pieces, each fainter than the last. Whole periods keep the flow unbroken.
          return Array.from({ length: Math.ceil(t.length / PIECE) }, (_, i) => {
            const piece = document.createElement('span');
            const top = t.top + i * PIECE;
            piece.className = 'stream';
            piece.style.cssText = `left: ${t.points[0][0] - 1}px; top: ${top}px; height: ${Math.min(PIECE, t.bottom - top)}px; opacity: ${strength(top / height)}`;
            piece.append(document.createElement('span'));
            return piece;
          });
        }
        const el = document.createElement('span');
        el.className = 'comet';
        el.dataset.tone = (t.warm ? 'warm' : 'cool') + (t.top > deepFrom ? '-deep' : '');
        el.hidden = true;
        const cycle = t.length + 450;
        const duration = (cycle / t.speed) * 1000;
        const motions = Array.from({ length: LINKS }, (_, link) => {
          const part = document.createElement('span');
          part.style.cssText = `--link: ${link}; opacity: ${strength(t.top / height)}`;
          el.append(part);
          const motion = part.animate(flight(t, cycle, link), { duration, iterations: Infinity });
          motion.pause();
          motion.currentTime = duration * t.offset;
          return motion;
        });
        comets.push({ top: t.top, bottom: t.bottom, el, motions });
        return el;
      }));
      cull();
    };

    let timer = 0;
    let built = false;
    // Language, filters, fonts and window size all change the layout.
    const resize = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(build, built ? 180 : 0);
      built = true;
    });
    resize.observe(page);
    if (!still) addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener('scroll', onScroll);
      comets.forEach((c) => c.motions.forEach((m) => m.cancel()));
    };
  }, []);

  return (
    <div className="circuit" ref={root} aria-hidden="true">
      <svg>
        <linearGradient id="trace" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1" ref={shade}>
          <stop /><stop /><stop /><stop />
        </linearGradient>
        <path ref={lines} /><path ref={nodes} />
      </svg>
      <div ref={signals} />
    </div>
  );
}
