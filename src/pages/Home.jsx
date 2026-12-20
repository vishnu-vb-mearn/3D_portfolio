import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import { useScrollTriggerRefresh } from '../hooks/useReveal';

// Main single-page portfolio assembling all six sections in order.
function Home() {
  // Recalculate ScrollTrigger positions once web fonts and lazy images finish loading.
  useScrollTriggerRefresh();

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}

export default Home;
