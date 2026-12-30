import { createRoot } from 'react-dom/client';
import '@fontsource-variable/familjen-grotesk';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/motion.css';
import './styles/studio.css';
import App from './App';
import { LangProvider } from './i18n';

createRoot(document.getElementById('root')!).render(<LangProvider><App /></LangProvider>);
