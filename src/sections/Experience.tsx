import { useLang } from '../i18n';
import { SectionHeading } from '../components/ui';

export function Experience() {
  const t = useLang().copy.experience;
  return (
    <section className="section wrap band" id="experience" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" title={t.title} />
      <ol className="timeline">
        {t.items.map((e, i) => (
          <li key={i} data-reveal>
            <span className="timeline-rail" aria-hidden="true" />
            <p className="timeline-period">{e.period}</p>
            <div>
              <h3>{e.place}</h3>
              <p className="timeline-role">{e.title}</p>
            </div>
            <p className="timeline-text">{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
