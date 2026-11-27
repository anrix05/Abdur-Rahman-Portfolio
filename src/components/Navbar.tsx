import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaBars, FaTimes } from 'react-icons/fa';
import { ArrowUpRight, Download, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SITE_CONFIG } from '../config/site';
import { scrollToSection } from '../utils/scroll';

const NAV_LINKS = [
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
  { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { name: 'PROJECTS', href: '#projects', id: 'projects' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const menuRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        setScrolled(window.scrollY > 20);
      }
    };
    window.addEventListener('scroll', controlNavbar, { passive: true });
    return () => window.removeEventListener('scroll', controlNavbar);
  }, []);

  // Track active section for desktop nav highlight
  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Body scroll lock & Lenis pause when mobile menu is open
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

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Escape key & focus trap
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && mobilePanelRef.current) {
        const focusables = mobilePanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const isLight = theme === 'light';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      scrollToSection(href);
    }, 50);
  };

  return (
    <header
      ref={menuRef}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))' }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between h-14 sm:h-16 px-3.5 sm:px-6 rounded-2xl transition-all duration-300 ${
            scrolled
              ? isLight
                ? 'bg-white/95 text-zinc-950 border border-zinc-200 shadow-xl backdrop-blur-xl'
                : 'bg-[#0c0c0e]/95 text-white border border-zinc-800 shadow-2xl backdrop-blur-xl'
              : isLight
                ? 'bg-white/80 text-zinc-950 border border-zinc-200/80 backdrop-blur-md'
                : 'bg-[#0c0c0e]/75 text-white border border-zinc-800/80 backdrop-blur-md'
          }`}
        >
          {/* Brand Logo */}
          <button
            type="button"
            className="flex items-center gap-2.5 cursor-pointer group shrink-0 text-left"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
            <span
              className={`font-display font-black text-[clamp(0.95rem,4vw,1.2rem)] tracking-[0.12em] uppercase group-hover:opacity-80 transition-opacity ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              {SITE_CONFIG.shortName}
            </span>
          </button>

          {/* Desktop Navigation Links (including CONTACT) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono tracking-[0.18em] font-semibold transition-all ${
                    isActive
                      ? isLight
                        ? 'bg-zinc-950 text-white'
                        : 'bg-white text-black'
                      : isLight
                        ? 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <button
              onClick={toggleTheme}
              className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-full border text-[11px] font-mono font-semibold tracking-wider transition-all cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 border-zinc-300 text-zinc-800 hover:bg-zinc-200'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800'
              }`}
              aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
              title={isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            >
              {isLight ? (
                <Sun size={13} className="text-amber-500" />
              ) : (
                <Moon size={13} className="text-zinc-300" />
              )}
              <span>{isLight ? 'LIGHT' : 'DARK'}</span>
            </button>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile - Abdur Rahman"
              title="GitHub Profile"
              className={`p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full transition-colors ${
                isLight ? 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <FaGithub size={16} />
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile - Abdur Rahman"
              title="LinkedIn Profile"
              className={`p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full transition-colors ${
                isLight ? 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <FaLinkedin size={16} />
            </a>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
                isLight
                  ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                  : 'bg-white text-black hover:bg-zinc-200'
              }`}
            >
              <span>RESUME</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 border-zinc-300 text-zinc-900'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-200'
              }`}
              aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            >
              {isLight ? <Sun size={16} className="text-amber-500" /> : <Moon size={16} />}
            </button>

            <button
              ref={toggleButtonRef}
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-zinc-950 text-white border-zinc-950'
                  : 'bg-white text-black border-white'
              }`}
            >
              {isOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div
          ref={mobilePanelRef}
          className="lg:hidden max-w-7xl mx-auto px-3 sm:px-6 mt-2"
        >
          <div
            className={`rounded-2xl border p-4 shadow-2xl backdrop-blur-xl space-y-2 ${
              isLight
                ? 'bg-white/95 border-zinc-200 text-zinc-950'
                : 'bg-[#0c0c0e]/95 border-zinc-800 text-white'
            }`}
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-mono text-xs font-bold tracking-[0.2em] uppercase transition-colors ${
                    isLight
                      ? 'hover:bg-zinc-100 text-zinc-900'
                      : 'hover:bg-zinc-900 text-zinc-100'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-[10px] text-zinc-500">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div
              className={`pt-3 mt-2 border-t flex items-center justify-between gap-2 ${
                isLight ? 'border-zinc-200' : 'border-zinc-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className={`p-2.5 rounded-xl border ${
                    isLight ? 'border-zinc-200 text-zinc-800' : 'border-zinc-800 text-zinc-200'
                  }`}
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className={`p-2.5 rounded-xl border ${
                    isLight ? 'border-zinc-200 text-zinc-800' : 'border-zinc-800 text-zinc-200'
                  }`}
                >
                  <FaLinkedin size={16} />
                </a>
              </div>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider ${
                  isLight ? 'bg-zinc-950 text-white' : 'bg-white text-black'
                }`}
              >
                <Download size={14} />
                <span>RESUME PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
