import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useMagnetic } from '../motion/useMagnetic';
import { ripple } from '../motion/ripple';
import { prefersReduced } from '../motion/core';

export function Arrow({ direction = 'right' }: { direction?: 'right' | 'up' | 'out' | 'down' }) {
  const path = <path d="M4 10h12M11 5l5 5-5 5" />;
  return (
    <span className={`arrow arrow-${direction}`} aria-hidden="true">
      <svg viewBox="0 0 20 20">{path}</svg>
      <svg viewBox="0 0 20 20">{path}</svg>
    </span>
  );
}

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'ghost';
  download?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

export function Button({ children, href, variant = 'primary', download, type = 'button', onClick }: ButtonProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useMagnetic(href ? link : button, variant === 'primary');
  const className = `button button-${variant}`;
  if (href) {
    const external = href.startsWith('http');
    return (
      <a ref={link} className={className} href={href} download={download} onClick={ripple} {...(external && { target: '_blank', rel: 'noreferrer' })}>
        {children}
      </a>
    );
  }
  return (
    <button ref={button} type={type} className={className} onClick={(e) => { ripple(e); onClick?.(); }}>
      {children}
    </button>
  );
}

export function SectionHeading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className="section-heading" data-reveal>
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
      <span className="section-line" aria-hidden="true" />
    </header>
  );
}

/** Counts up once when scrolled into view. Screen readers get the final value. */
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (prefersReduced()) return;
    el.textContent = `0${suffix}`;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 900));
        el.textContent = `${Math.round((1 - (1 - t) ** 3) * value)}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);
  return (
    <span className="counter">
      <span className="sr-only">{value}{suffix}</span>
      <span ref={ref} aria-hidden="true">{value}{suffix}</span>
    </span>
  );
}

/** Image with a shimmer skeleton that fades out once loaded. */
export function Picture({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="picture" data-loaded={loaded || undefined}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        ref={(el) => { if (el?.complete) setLoaded(true); }}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}

export function Checkmark() {
  return (
    <svg className="checkmark" viewBox="0 0 52 52" aria-hidden="true">
      <circle cx="26" cy="26" r="23" pathLength={1} />
      <path d="M15 27l8 8 15-17" pathLength={1} />
    </svg>
  );
}
