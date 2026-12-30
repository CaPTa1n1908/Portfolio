import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../i18n';
import { prefersReduced } from '../motion/core';

/** Accessible dialog shell: focus trap, Escape, scroll lock, exit animation and focus return. */
export function Modal({ labelledBy, onClose, children }: { labelledBy: string; onClose: () => void; children: ReactNode }) {
  const { copy } = useLang();
  const [closing, setClosing] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const [opener] = useState(() => document.activeElement as HTMLElement | null);
  const close = useCallback(() => setClosing(true), []);

  useEffect(() => {
    if (!closing) return;
    const id = setTimeout(onClose, prefersReduced() ? 0 : 320);
    return () => clearTimeout(id);
  }, [closing, onClose]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('scroll-locked');
    dialog.current!.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      const items = dialog.current!.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === dialog.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      html.classList.remove('scroll-locked');
      // The page is still inert during this cleanup; restore focus right after.
      setTimeout(() => opener?.focus({ preventScroll: true }));
    };
  }, [close, opener]);

  return (
    <div className="modal" data-closing={closing || undefined}>
      <div className="modal-backdrop" onClick={close} />
      <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby={labelledBy} tabIndex={-1} ref={dialog}>
        <button type="button" className="icon-button modal-close" aria-label={copy.a11y.close} onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {children}
      </div>
    </div>
  );
}
