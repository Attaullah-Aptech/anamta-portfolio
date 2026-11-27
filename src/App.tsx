import { About } from './components/About';
import { Ambient } from './components/Ambient';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';
import { BackToTop, Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/HeroExtras';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { usePointerFx } from './hooks/usePointerFx';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();
  usePointerFx();

  return (
    <>
      <Ambient />
      <Cursor />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
