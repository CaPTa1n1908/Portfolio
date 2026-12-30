import type { Project } from '../data/projects';
import { useLang } from '../i18n';
import { cssVars } from '../motion/core';
import { Modal } from './Modal';
import { Arrow, Button } from './ui';
import { ProjectCover } from './ProjectCover';

export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const t = useLang().copy.projects;
  const text = t.items[project.id];
  const facts = [[t.role, project.role], [t.team, text.team], [t.when, text.period]];

  return (
    <Modal labelledBy="modal-title" onClose={onClose}>
      <div className="modal-cover" data-shot={project.screenshot && ''}><ProjectCover project={project} alt={text.shot} /></div>
      <div className="modal-body">
        <div className="modal-item" style={cssVars({ '--i': 0 })}>
          <h2 id="modal-title">{project.title}</h2>
          <p className="modal-tagline">{text.tagline}</p>
        </div>
        <dl className="modal-facts modal-item" style={cssVars({ '--i': 1 })}>
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="modal-overview modal-item" style={cssVars({ '--i': 2 })}>{text.overview}</p>
        <div className="modal-item" style={cssVars({ '--i': 3 })}>
          <h3>{t.work}</h3>
          <ul className="modal-work">{text.work.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
        <div className="modal-item" style={cssVars({ '--i': 4 })}>
          <h3>{t.stack}</h3>
          <ul className="tags">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <div className="modal-links modal-item" style={cssVars({ '--i': 5 })}>
          {project.links.map((l, i) => (
            <Button key={l.href} href={l.href} variant={i ? 'ghost' : 'primary'}>{t.links[l.kind]}<Arrow direction="out" /></Button>
          ))}
          {!project.links.length && <p className="muted">{t.noLinks}</p>}
        </div>
      </div>
    </Modal>
  );
}
