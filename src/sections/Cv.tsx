import { profile } from '../data/profile';
import { useLang } from '../i18n';
import { Button, Picture, SectionHeading } from '../components/ui';

export function Cv({ onOpen }: { onOpen: () => void }) {
  const t = useLang().copy.cv;
  return (
    <section className="section wrap" id="cv" aria-labelledby="cv-title">
      <SectionHeading id="cv-title" title={t.title} />
      <div className="cv-grid">
        <div className="cv-info" data-reveal>
          <p>{t.text}</p>
          <ul className="tags">{t.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
          <div className="cv-actions">
            <Button onClick={onOpen}>{t.open}</Button>
            <Button href={profile.cv} variant="ghost" download>{t.download}</Button>
          </div>
        </div>
        <div data-reveal>
          <button type="button" className="cv-stack" data-cursor="view" aria-haspopup="dialog" aria-label={t.open} onClick={onOpen}>
            {[...profile.cvPages].reverse().map((src) => <Picture key={src} src={src} alt="" width={1192} height={1684} />)}
          </button>
        </div>
      </div>
    </section>
  );
}
