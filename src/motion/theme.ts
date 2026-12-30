import { EASE, prefersReduced } from './core';

export type Theme = 'light' | 'dark';
export const currentTheme = () => document.documentElement.dataset.theme as Theme;

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = theme === 'dark' ? '#0D1C3D' : '#E0E9F7';
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* storage can be blocked; the theme still applies for this visit */
  }
}

/** Switches theme with a circle growing from the toggle, or instantly where unsupported. */
export function switchTheme(theme: Theme, origin: HTMLElement) {
  if (!document.startViewTransition || prefersReduced()) return apply(theme);
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;
  root.classList.add('theme-switching');
  const transition = document.startViewTransition(() => apply(theme));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: EASE, pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove('theme-switching'));
}
