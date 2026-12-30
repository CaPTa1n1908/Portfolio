import { useLang } from '../i18n';
import { Arrow } from '../components/ui';

export function Footer() {
  const { copy } = useLang();
  const t = copy.footer;
  return (
    <footer className="footer deep">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} {copy.name}, {t.place}</p>
        <a className="to-top" href="#top">{t.top}<Arrow direction="up" /></a>
      </div>
    </footer>
  );
}
