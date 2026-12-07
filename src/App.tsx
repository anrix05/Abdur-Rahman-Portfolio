import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

function MainContent() {
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState('Full-Stack Web Development');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const openContactWithService = (service?: string) => {
    if (service) setContactService(service);
    setContactOpen(true);
  };

  return (
    <div className="min-h-[100dvh] bg-[#FAFAFA] text-[#121212] font-sans antialiased">
      {/* Organic Glowing Ring Preloader */}
      <Preloader onComplete={() => setLoading(false)} />

      <div className={`transition-opacity duration-500 ${loading ? 'opacity-0 h-[100dvh] overflow-hidden' : 'opacity-100'}`}>
        {/* Editorial Top Navigation */}
        <Navbar onOpenContact={() => openContactWithService()} />

        {/* 1. Hero Section (Light #FAFAFA + Metallic Title + Centered Portrait) */}
        <div id="hero">
          <Hero />
        </div>

        {/* 2. About Section (Dark #0D0D0D ScrollExpandMedia) */}
        <div id="about">
          <About onOpenContact={() => openContactWithService()} />
        </div>

        {/* 3. Experience Section (Dark #070709 Horizontal Spatial Canvas) */}
        <div id="experience">
          <Experience />
        </div>

        {/* 4. Projects Section (Light #FAFAFA WebGL FlexCarousel + WorksWheel + Case Study Modal) */}
        <div id="projects">
          <Projects />
        </div>

        {/* 5. Capabilities / Services Accordion (Light #FAFAFA) */}
        <div id="skills">
          <Skills onInquire={(service) => openContactWithService(service)} />
        </div>

        {/* 6. Dark Editorial Footer & Let's Talk Callout */}
        <div id="contact">
          <Footer onOpenContact={() => openContactWithService()} onCopyToast={showToast} />
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultService={contactService}
        onToast={showToast}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-[9999] bg-black text-white px-5 py-3 rounded-full text-xs font-semibold shadow-2xl flex items-center gap-2 border border-neutral-700">
          <span className="text-emerald-400">●</span>
          <span>{toastMsg}</span>
        </div>
      )}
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
