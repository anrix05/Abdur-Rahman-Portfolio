import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FileText } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { scrollToSection } from '../utils/scroll';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { name: 'HOME', href: '#hero', id: 'hero' },
  { name: 'ABOUT ME', href: '#about', id: 'about' },
  { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { name: 'PROJECTS', href: '#projects', id: 'projects' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
];

const Navbar = ({ onOpenContact }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-25% 0px -55% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Body scroll lock & Lenis pause when mobile drawer is open
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      scrollToSection(href, 12);
    }, 60);
  };

  return (
    <>
      <header
        className="relative z-40 bg-[#FAFAFA] transition-all duration-300 w-full pt-5 sm:pt-6 pb-3 sm:pb-4 px-5 sm:px-8 md:px-14 max-w-[1400px] mx-auto flex items-center justify-between"
        data-purpose="site-navigation"
      >
        {/* Brand Wordmark */}
        <a
          className="group font-extrabold text-base sm:text-xl tracking-tight text-black flex items-center whitespace-nowrap"
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
        >
          <span>ABDUR RAHMAN</span>
        </a>

        {/* Center Navigation Pill */}
        <nav
          className="hidden md:flex items-center gap-1 p-1 bg-white/95 border border-[#E2E2E2] rounded-full shadow-sm text-xs font-semibold tracking-wider text-neutral-600"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${
                  isActive
                    ? 'border-neutral-300 text-black'
                    : 'border-transparent hover:border-neutral-200 hover:text-black'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onOpenContact}
            className="px-4 py-2 rounded-full border border-transparent hover:border-neutral-200 hover:text-black transition whitespace-nowrap cursor-pointer"
          >
            CONTACT
          </button>
        </nav>

        {/* Right Social & Mobile Hamburger Pill */}
        <div className="flex items-center gap-1.5 md:gap-2 p-1.5 bg-white/95 border border-[#E2E2E2] rounded-full shadow-sm">
          <a
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 transition text-neutral-700 hover:text-black"
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <FaGithub size={15} />
          </a>

          <a
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 transition text-neutral-700 hover:text-black"
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <FaLinkedin size={14} />
          </a>

          <a
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 transition text-neutral-700 hover:text-black"
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF"
            title="Resume PDF"
          >
            <FileText size={14} />
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
            aria-expanded={isOpen}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center hover:bg-neutral-100 transition text-neutral-700 ml-0.5 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="4" x2="20" y1="7" y2="7" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="17" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Echo-style Mobile Slide-over Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 flex justify-end ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setIsOpen(false);
        }}
      >
        <div
          ref={drawerRef}
          className={`w-4/5 max-w-sm bg-white h-full p-8 flex flex-col justify-between transition-transform duration-300 shadow-2xl ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
              <span className="font-extrabold text-lg tracking-tight text-black">ABDUR RAHMAN</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Menu"
                className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 hover:border-black cursor-pointer"
              >
                ✕
              </button>
            </div>

            <nav className="flex flex-col gap-3 mt-8 text-base font-bold tracking-wider text-neutral-900" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-2.5 border-b border-neutral-100 hover:text-neutral-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                className="py-2.5 text-left text-black hover:underline cursor-pointer"
              >
                CONTACT
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-neutral-200 space-y-2">
            <p className="text-xs uppercase tracking-widest text-neutral-400">ABDUR RAHMAN</p>
            <p className="text-xs text-neutral-600">Full-Stack &amp; Mobile Developer · Mumbai</p>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-bold uppercase tracking-wider underline text-black"
            >
              Download Resume (PDF) ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
