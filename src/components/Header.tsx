import { useEffect, useRef, useState } from 'react';
import { sectionIds } from '../data/profile';
import { useLang } from '../i18n';
import { cssVars } from '../motion/core';
import { currentTheme, switchTheme, type Theme } from '../motion/theme';

function RollingText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        {[...text].map((char, i) => (
          <span key={i} data-char={char} style={cssVars({ '--i': i })}>{char}</span>
        ))}
      </span>
    </>
  );
}

function LangToggle() {
  const { lang, copy, toggle } = useLang();
  return (
    <button type="button" className="lang-toggle" aria-label={copy.a11y.toOther} onClick={toggle}>
      <span data-on={lang === 'en' || undefined}>EN</span>
      <span data-on={lang === 'vi' || undefined}>VI</span>
    </button>
  );
}

function ThemeToggle() {
  const { a11y } = useLang().copy;
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      aria-label={next === 'dark' ? a11y.toDark : a11y.toLight}
      onClick={(e) => {
        switchTheme(next, e.currentTarget);
        setTheme(next);
      }}
    >
      <svg viewBox="0 0 24 24" className="sun" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" />
      </svg>
      <svg viewBox="0 0 24 24" className="moon" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z" /></svg>
    </button>
  );
}

export function Header() {
  const { copy } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 821px)');
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      toggle.current?.focus();
    };
    const covered = document.querySelectorAll<HTMLElement>('main, footer');
    covered.forEach((el) => (el.inert = true));
    document.documentElement.classList.add('scroll-locked');
    addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      covered.forEach((el) => (el.inert = false));
      document.documentElement.classList.remove('scroll-locked');
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="site-header deep" data-open={open || undefined}>
      <span className="scroll-progress" data-progress aria-hidden="true" />
      <div className="wrap header-row">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="30" height="30" />
          <span>{copy.name}</span>
        </a>
        <nav id="site-nav" aria-label={copy.a11y.mainNav}>
          <ul>
            {sectionIds.map((id, i) => {
              return (
                <li key={id} style={cssVars({ '--i': i })}>
                  <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                    <RollingText text={copy.nav[i]} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <LangToggle />
        <ThemeToggle />
        <button
          ref={toggle}
          type="button"
          className="icon-button menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? copy.a11y.closeMenu : copy.a11y.openMenu}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
