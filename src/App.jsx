import { useTheme } from './hooks/useTheme';
import { SkipLink } from './components/ui/SkipLink';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import './styles/global.css';

/**
 * App — Componente raiz
 * Gerencia o tema e compõe toda a estrutura da SPA
 */
function App() {
  const { theme, cycleTheme } = useTheme();

  return (
    <>
      {/* Skip link — primeiro elemento focável */}
      <SkipLink />

      {/* Header fixo com navegação e controle de tema */}
      <Header theme={theme} onCycleTheme={cycleTheme} />

      {/* Conteúdo principal */}
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>

      {/* Rodapé */}
      <Footer />
    </>
  );
}

export default App;
