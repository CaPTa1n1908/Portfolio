import { useRef, useState, type PointerEvent } from 'react';
import { projects, type Category, type Project } from '../data/projects';
import { useLang } from '../i18n';
import { cssVars, hasFinePointer, prefersReduced } from '../motion/core';
import { flip } from '../motion/flip';
import { Arrow, Counter, SectionHeading } from '../components/ui';
import { ProjectCover } from '../components/ProjectCover';

type Filter = 'All' | Category;
const filters: Filter[] = ['All', 'AI', 'Full-stack'];
const matches = (p: Project, f: Filter) => f === 'All' || p.categories.includes(f);

function tilt(e: PointerEvent<HTMLElement>) {
  if (!hasFinePointer() || prefersReduced()) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--px', `${(((e.clientX - box.left) / box.width - 0.5) * -14).toFixed(1)}px`);
  el.style.setProperty('--py', `${(((e.clientY - box.top) / box.height - 0.5) * -14).toFixed(1)}px`);
}

export function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const t = useLang().copy.projects;
  const [filter, setFilter] = useState<Filter>('All');
  const list = useRef<HTMLUListElement>(null);
  const shown = projects.filter((p) => matches(p, filter)).length;

  return (
    <section className="section wrap band" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title={t.title} />
      <div className="filters" role="group" aria-label={t.filterLabel} data-reveal>
        <span className="filter-pill" style={{ transform: `translateX(${filters.indexOf(filter) * 100}%)` }} aria-hidden="true" />
        {filters.map((f, i) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => f !== filter && flip(list.current!, () => setFilter(f))}>{t.filters[i]}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{t.shown(shown)}</p>
      <ul className="project-list" ref={list}>
        {projects.map((p) => {
          const text = t.items[p.id];
          return (
            <li key={p.id} className="project" data-featured={p.featured && ''} hidden={!matches(p, filter)} data-reveal data-cursor="view" onPointerMove={tilt}>
              <div className="project-cover"><div className="project-cover-inner"><ProjectCover project={p} /></div></div>
              <div className="project-info">
                <h3>
                  <button type="button" aria-haspopup="dialog" onClick={() => onOpen(p)}><span>{p.title}</span></button>
                  <Arrow direction="out" />
                </h3>
                <p className="project-tagline">{text.tagline}</p>
                <p className="project-meta">{p.role}, {text.period}</p>
                {p.metric && <p className="project-metric"><Counter value={p.metric} suffix="+" /> {text.metric}</p>}
                <ul className="tags">
                  {p.stack.slice(0, 5).map((s, i) => <li key={s} style={cssVars({ '--i': i })}>{s}</li>)}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
