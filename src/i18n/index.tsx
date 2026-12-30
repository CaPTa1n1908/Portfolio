import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { en, type Copy } from './en';
import { vi } from './vi';

export type Lang = 'en' | 'vi';
const copies: Record<Lang, Copy> = { en, vi };

interface LangState {
  lang: Lang;
  copy: Copy;
  toggle: () => void;
}
const LangContext = createContext<LangState | null>(null);

function savedLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(savedLang);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.title = copies[lang].title;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* storage can be blocked; the choice still applies for this visit */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, copy: copies[lang], toggle: () => setLang((l) => (l === 'en' ? 'vi' : 'en')) }), [lang]);
  return <LangContext value={value}>{children}</LangContext>;
}

export function useLang() {
  const state = useContext(LangContext);
  if (!state) throw new Error('useLang must be used inside LangProvider');
  return state;
}
