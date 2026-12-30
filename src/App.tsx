import { useCallback, useState } from 'react';
import { useLang } from './i18n';
import { useScrollEffects } from './motion/useScrollEffects';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Cursor } from './components/Cursor';
import { Circuit } from './components/Circuit';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Cv } from './sections/Cv';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import type { Project } from './data/projects';

export default function App() {
  const { copy } = useLang();
  const [ready, setReady] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  useScrollEffects(ready);
  const reveal = useCallback(() => setReady(true), []);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);
  const closeProject = useCallback(() => setProject(null), []);

  return (
    <>
      <Preloader onReveal={reveal} />
      <div className="page" data-ready={ready || undefined} inert={project !== null || cvOpen}>
        <a className="skip-link" href="#main">{copy.skip}</a>
        <Circuit />
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero ready={ready} />
          <About />
          <Projects onOpen={setProject} />
          <Skills />
          <Experience />
          <Cv onOpen={openCv} />
          <Contact />
        </main>
        <Footer />
      </div>
      {project && <ProjectModal project={project} onClose={closeProject} />}
      {cvOpen && <CvModal onClose={closeCv} />}
      <Cursor />
    </>
  );
}
