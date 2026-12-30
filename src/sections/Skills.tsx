import { logoRows } from '../data/logos';
import { skillItems } from '../data/skills';
import { useLang } from '../i18n';
import { cssVars } from '../motion/core';
import { SectionHeading } from '../components/ui';

export function Skills() {
  const t = useLang().copy.skills;
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHeading id="skills-title" title={t.title} />
        {t.groups.map((group, g) => (
          <div className="skill-group" key={g}>
            <div data-reveal>
              <h3>{group.title}</h3>
              <p className="muted">{group.note}</p>
            </div>
            <ul className="chips">
              {skillItems[g].map((item, i) => (
                <li key={item} data-reveal style={cssVars({ '--i': i })}><span className="chip">{t.names?.[item] ?? item}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* Decorative: every name here is already in the lists above. */}
      <div className="marquee" data-loop aria-hidden="true">
        {logoRows.map((row, r) => (
          <div className="marquee-row" key={r}>
            {[0, 1].map((half) => (
              <ul key={half}>
                {[...row, ...row].map((logo, i) => (
                  <li key={i}>
                    <svg viewBox="0 0 24 24" style={cssVars({ '--light': logo.light, '--dark': logo.dark })}><path d={logo.path} /></svg>
                    <span>{logo.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
