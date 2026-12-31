import { useLang } from '../i18n';
import { cssVars } from '../motion/core';
import { Picture, SectionHeading } from '../components/ui';

export function About() {
  const t = useLang().copy.about;
  return (
    <section className="section wrap" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" title={t.title} />
      <div className="about-grid">
        <div className="portrait" data-reveal>
          <div className="portrait-inner" data-parallax="-0.03">
            <Picture src="/images/portrait.jpg" alt={t.portrait} width={800} height={896} />
          </div>
        </div>
        <div className="about-text">
          {t.text.map((p, i) => <p key={i} data-reveal style={cssVars({ '--i': i })}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
