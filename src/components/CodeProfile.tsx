import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n';
import type { Copy } from '../i18n/en';
import { cssVars, prefersReduced } from '../motion/core';

const KEYWORDS = new Set(['const', 'export', 'default', 'function', 'return']);
const TYPE_MS = 3600;
const items = (list: string[]) => list.map((i) => `    '${i}',`).join('\n');

const aboutSource = (c: Copy) => `const truong: Engineer = {
  name: '${c.name}',
  role: 'Software Engineer',
  born: '${c.code.born}',
  based: '${c.code.based}',
  school: '${c.code.school}',
  english: '${c.code.english}',

  skills: {
    frontend: ['React', 'TypeScript', 'Redux'],
    backend: ['Node.js', 'MongoDB', 'MySQL'],
    ai: ['OpenAI', 'Gemini', 'Claude'],
  },

  openTo: '${c.code.openTo}',
};

export default function AboutMe() {
  return <Profile {...truong} />;
}`;

const hobbySource = (c: Copy) => `const offWork: Hobbies = {
  sports: [
${items(c.code.sports)}
  ],
  games: [
${items(c.code.games)}
  ],
  other: [${c.code.other.map((i) => `'${i}'`).join(', ')}],
};

export default function MyHobbies() {
  return <FreeTime {...offWork} />;
}`;

function tokenize(code: string) {
  return code.split('\n').map((line) =>
    (line.match(/\s+|'[^']*'|\w+|[^\s\w']+/g) ?? []).map((text, i, all) => {
      const kind = KEYWORDS.has(text)
        ? 'key'
        : text[0] === "'"
          ? 'str'
          : /^[A-Z]/.test(text)
            ? 'type'
            : /^\w/.test(text)
              ? all[i + 1]?.startsWith(':') ? 'prop' : 'name'
              : 'punc';
      return { text, kind };
    }),
  );
}

/** Two short source files about me, typed out the first time each one is opened. */
export function CodeProfile({ ready }: { ready: boolean }) {
  const { copy } = useLang();
  const [tab, setTab] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const typed = useRef(new Set<number>());
  const files = useMemo(() => {
    const sources = [aboutSource(copy), hobbySource(copy)];
    return sources.map((source, i) => ({ name: [copy.code.aboutFile, copy.code.hobbyFile][i], source, lines: tokenize(source) }));
  }, [copy]);
  const file = files[tab];
  const longest = Math.max(...files.map((f) => f.lines.length));

  useEffect(() => {
    if (!ready) return;
    const el = root.current!;
    if (prefersReduced() || typed.current.has(tab)) {
      el.dataset.done = '';
      return;
    }
    delete el.dataset.done;
    const chars = [...el.querySelectorAll<HTMLElement>('[data-c]')];
    const start = performance.now() + (tab === 0 ? 450 : 0);
    let shown = 0;
    let frame = requestAnimationFrame(function tick(now) {
      const goal = Math.min(chars.length, Math.max(0, Math.round(((now - start) / TYPE_MS) * chars.length)));
      if (goal > shown) {
        chars[shown - 1]?.removeAttribute('data-caret');
        for (; shown < goal; shown++) chars[shown].dataset.on = '';
        chars[shown - 1].dataset.caret = '';
      }
      if (shown < chars.length) frame = requestAnimationFrame(tick);
      else typed.current.add(tab);
    });
    return () => {
      // Switching file or language mid-way: show the whole file from then on.
      cancelAnimationFrame(frame);
      typed.current.add(tab);
    };
  }, [ready, tab, files]);

  return (
    <div className="code deep" ref={root} style={cssVars({ '--lines': longest })}>
      <div className="code-bar">
        {files.map((f, i) => (
          <button key={i} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>{f.name}</button>
        ))}
      </div>
      <p className="sr-only">{file.source}</p>
      <pre key={tab} aria-hidden="true">
        {file.lines.map((line, i) => (
          <code key={i}>
            {line.map((t, j) => (
              <span key={j} className={`tk-${t.kind}`}>
                {Array.from(t.text, (char, k) => <span key={k} data-c="">{char}</span>)}
              </span>
            ))}
            {'\n'}
          </code>
        ))}
      </pre>
    </div>
  );
}
