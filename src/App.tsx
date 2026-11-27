import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import StoryProgress from './components/StoryProgress';

gsap.registerPlugin(ScrollTrigger);

function MainContent() {
  const [loading, setLoading] = useState(true);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia('(hover: none), (pointer: coarse)').matches ||
        (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0));

    if (prefersReducedMotion || isTouchDevice) {
      (window as unknown as { __lenis?: unknown }).__lenis = undefined;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      syncTouch: false,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      (window as unknown as { __lenis?: unknown }).__lenis = undefined;
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  return (
    <div
      className={`min-h-[100dvh] relative overflow-x-clip font-sans transition-colors duration-500 ${
        isLight
          ? 'bg-[#f6f5f2] text-zinc-900 selection:bg-zinc-900 selection:text-white'
          : 'bg-[#050505] text-zinc-100 selection:bg-white selection:text-black'
      }`}
    >
      {/* Subtle Analog Cinema Film Grain */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] film-grain opacity-60 dark:opacity-100"
        aria-hidden="true"
      />

      {/* Intro Preloader (first visit per session) */}
      <Preloader onComplete={() => setLoading(false)} />

      <Cursor />
      <StoryProgress />

      <div
        className={`relative z-10 transition-opacity duration-500 ${
          loading ? 'opacity-0 h-[100dvh] overflow-hidden' : 'opacity-100'
        }`}
      >
        <Navbar />
        <div id="hero" className="scroll-mt-24">
          <Hero />
        </div>
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-14 sm:space-y-24 lg:space-y-36 pb-16 sm:pb-24 lg:pb-32">
          <div id="about" className="scroll-mt-28">
            <About />
          </div>
          <div id="skills" className="scroll-mt-28">
            <Skills />
          </div>
          <div id="experience" className="scroll-mt-28">
            <Experience />
          </div>
          <div id="projects" className="scroll-mt-28">
            <Projects />
          </div>
          <div id="contact" className="scroll-mt-28">
            <Contact />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}

export default App;
