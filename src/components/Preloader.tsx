import { useEffect, useRef, useState } from 'react';
import { cssVars, prefersReduced } from '../motion/core';
import { useLang } from '../i18n';

const COUNT_MS = 1700;
const EXIT_MS = 800;
const imports = ['AboutMe', 'Projects', 'Skills', 'Experience', 'Contact'];

/** First load: the page's own imports run past while the counter climbs to 100%. */
export function Preloader({ onReveal }: { onReveal: () => void }) {
  const { copy } = useLang();
  const [phase, setPhase] = useState<'count' | 'exit' | 'done'>(() => (prefersReduced() ? 'done' : 'count'));
  const number = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReduced()) {
      onReveal();
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      const eased = 1 - (1 - t) ** 2;
      if (number.current) number.current.textContent = `${Math.round(eased * 100)}%`;
      if (line.current) line.current.style.transform = `scaleX(${eased})`;
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    // Timers, not frames, drive the phases so a background tab never gets stuck.
    const exit = setTimeout(() => {
      setPhase('exit');
      onReveal();
    }, COUNT_MS + 120);
    const done = setTimeout(() => setPhase('done'), COUNT_MS + 120 + EXIT_MS);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(exit);
      clearTimeout(done);
    };
  }, [onReveal]);

  if (phase === 'done') return null;
  return (
    <div className="preloader" data-phase={phase} aria-hidden="true">
      <div className="preloader-half" />
      <div className="preloader-half" />
      <div className="preloader-content">
        <p className="preloader-name"><span>{copy.name}</span></p>
        <div className="preloader-code">
          {imports.map((name, i) => (
            <code key={name} style={cssVars({ '--i': i })}>
              <b>import</b> {'{ '}<i>{name}</i>{' }'} <b>from</b> <u>{`'./${name}'`}</u>;
            </code>
          ))}
        </div>
        <div className="preloader-row">
          <span className="preloader-track"><span ref={line} /></span>
          <span className="preloader-count" ref={number}>0%</span>
        </div>
      </div>
    </div>
  );
}
