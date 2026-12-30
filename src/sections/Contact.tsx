import { useEffect, useRef, useState, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { useLang } from '../i18n';
import { Arrow, Button, Checkmark, SectionHeading } from '../components/ui';

export function Contact() {
  const t = useLang().copy.contact;
  const [drafted, setDrafted] = useState(false);
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');
  const success = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (drafted) success.current?.focus();
  }, [drafted]);
  useEffect(() => {
    if (copy === 'idle') return;
    const id = setTimeout(() => setCopy('idle'), 2500);
    return () => clearTimeout(id);
  }, [copy]);

  // No backend: the form prepares an email that the visitor sends themselves.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = t.subject(String(data.get('name')));
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDrafted(true);
  };

  const copyEmail = () => {
    if (!navigator.clipboard) return setCopy('failed');
    navigator.clipboard.writeText(profile.email).then(() => setCopy('done'), () => setCopy('failed'));
  };

  return (
    <section className="section contact deep" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHeading id="contact-title" title={t.title} />
        <div className="contact-grid">
          <div className="contact-side" data-reveal>
            <p>{t.text}</p>
            <ul className="social">
              {profile.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}<Arrow direction="out" /></a></li>
              ))}
            </ul>
            <button type="button" className="copy" onClick={copyEmail}>
              <span role="status">{copy === 'done' ? t.copied : copy === 'failed' ? profile.email : t.copy}</span>
            </button>
          </div>
          <div className="contact-main" data-reveal>
            {drafted ? (
              <div className="success" ref={success} tabIndex={-1}>
                <Checkmark />
                <h3>{t.doneTitle}</h3>
                <p>{t.doneText} <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
                <Button variant="ghost" onClick={() => setDrafted(false)}>{t.again}</Button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div className="field">
                  <input id="name" name="name" autoComplete="name" placeholder=" " required />
                  <label htmlFor="name">{t.name}</label><span />
                </div>
                <div className="field">
                  <input id="email" name="email" type="email" autoComplete="email" placeholder=" " required />
                  <label htmlFor="email">{t.email}</label><span />
                </div>
                <div className="field">
                  <textarea id="message" name="message" rows={4} placeholder=" " required />
                  <label htmlFor="message">{t.message}</label><span />
                </div>
                <div className="form-end">
                  <Button type="submit">{t.submit}<Arrow /></Button>
                  <p className="muted">{t.hint}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
