import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { useLang } from '../i18n';
import { cssVars, prefersReduced } from '../motion/core';
import { Arrow, Button } from '../components/ui';
import { CodeProfile } from '../components/CodeProfile';

/** Rotates through the roles. Screen readers get the main one only. */
function RoleSlot({ ready }: { ready: boolean }) {
  const [index, setIndex] = useState(0);
  const count = profile.roles.length;
  useEffect(() => {
    if (!ready || prefersReduced()) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, 2800);
    return () => clearInterval(id);
  }, [ready, count]);
  return (
    <>
      <span className="sr-only">{profile.roles[0]}</span>
      <span className="role-slot" aria-hidden="true">
        {profile.roles.map((role, i) => (
          <span key={role} data-state={i === index ? 'on' : i === (index - 1 + count) % count ? 'out' : 'next'}>{role}</span>
        ))}
      </span>
    </>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const t = useLang().copy.hero;
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <p className="status hero-fade" style={cssVars({ '--i': 0 })}><span className="status-dot" aria-hidden="true" />{t.status}</p>
          <h1 id="hero-title">
            <span className="line" style={cssVars({ '--i': 0 })}><span>{t.greeting} </span></span>
            <span className="line hero-role" style={cssVars({ '--i': 1 })}><span><RoleSlot ready={ready} /></span></span>
          </h1>
          <p className="hero-intro hero-fade" style={cssVars({ '--i': 3 })}>{t.intro}</p>
          <div className="hero-actions hero-fade" style={cssVars({ '--i': 4 })}>
            <Button href="#projects">{t.projects}<Arrow direction="down" /></Button>
            <Button href="#cv" variant="ghost">{t.cv}</Button>
          </div>
        </div>
        <div className="hero-code hero-fade" style={cssVars({ '--i': 2 })}><CodeProfile ready={ready} /></div>
      </div>
    </section>
  );
}
