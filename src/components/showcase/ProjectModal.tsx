import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  ArrowUpRight,
  Play,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import type { Project } from '../../data/projects';
import { AutoShedBlueprint, DigitalKeypadLockBlueprint } from './BlueprintDrawings';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  isLight: boolean;
}

export function ProjectModal({ project, onClose, isLight }: ProjectModalProps) {
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);
  const [mediaSelection, setMediaSelection] = useState<{
    slug: string;
    mode: 'video' | number;
  } | null>(null);

  const defaultMedia: 'video' | number = project?.assets.video ? 'video' : 0;
  const activeMedia: 'video' | number =
    project && mediaSelection?.slug === project.slug ? mediaSelection.mode : defaultMedia;

  const setActiveMedia = (mode: 'video' | number) => {
    if (!project) return;
    setMediaSelection({ slug: project.slug, mode });
  };

  // Capture trigger element & reset scroll when project opens
  useEffect(() => {
    if (project) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement | null;
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    }
  }, [project]);

  // Lock body scroll, pause Lenis, trap focus & handle keyboard navigation
  useEffect(() => {
    if (!project) return;

    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (lenis) lenis.stop();

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    if (modalScrollRef.current) {
      modalScrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      const scrollEl = modalScrollRef.current;
      if (!scrollEl) return;

      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          scrollEl.scrollBy({ top: 120, behavior: 'smooth' });
          e.preventDefault();
        }
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          scrollEl.scrollBy({ top: -120, behavior: 'smooth' });
          e.preventDefault();
        }
      } else if (e.key === 'Home') {
        scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
        e.preventDefault();
      } else if (e.key === 'End') {
        scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
        e.preventDefault();
      }

      if (e.key === 'Tab') {
        const focusables = scrollEl.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      if (lenis) lenis.start();
      previouslyFocusedElement.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const screens = project.assets.screens || [];
  const hasScreens = screens.length > 0;
  const hasVideo = Boolean(project.assets.video);
  const isHardwareBlueprint =
    project.slug === 'auto-shed' || project.slug === 'digital-keypad-lock';

  const modalContent = (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-5 lg:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Dimmed Blurred Cinema Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
          aria-hidden="true"
        />

        {/* Wide Editorial Case Study Dossier */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full max-w-6xl max-h-[94dvh] sm:max-h-[92dvh] rounded-2xl sm:rounded-3xl border shadow-2xl z-10 flex flex-col overflow-hidden focus:outline-none ${
            isLight
              ? 'bg-white text-zinc-950 border-zinc-300'
              : 'bg-[#0c0c0e] text-white border-zinc-800'
          }`}
        >
          {/* Top Dossier Header Bar */}
          <div
            className={`flex items-center justify-between gap-4 border-b px-4 sm:px-7 py-4 sm:py-5 shrink-0 z-20 ${
              isLight ? 'border-zinc-200 bg-zinc-50/80' : 'border-zinc-800 bg-[#08080a]'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span
                  className={`text-[clamp(9px,2.4vw,11px)] font-mono uppercase tracking-[0.2em] font-bold ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  CASE STUDY // {project.categoryLabel}
                </span>
                {project.featured && (
                  <span
                    className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase tracking-widest font-bold border ${
                      isLight
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-black border-white'
                    }`}
                  >
                    FLAGSHIP
                  </span>
                )}
              </div>
              <h2
                id="modal-project-title"
                className="font-display font-extrabold text-[clamp(1.2rem,4.5vw,2.1rem)] uppercase tracking-wider leading-tight break-words mt-0.5"
              >
                {project.title}
              </h2>
            </div>

            {/* Header Quick Links + Close */}
            <div className="flex items-center gap-2 shrink-0">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider border transition-all ${
                    isLight
                      ? 'bg-zinc-950 text-white border-zinc-950 hover:bg-zinc-800'
                      : 'bg-white text-black border-white hover:bg-zinc-200'
                  }`}
                >
                  <span>LIVE</span>
                  <ArrowUpRight size={13} />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View source code on GitHub"
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider border transition-all ${
                    isLight
                      ? 'bg-white text-zinc-900 border-zinc-300 hover:bg-zinc-100'
                      : 'bg-zinc-900 text-zinc-200 border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  <Github size={14} />
                  <span>CODE</span>
                </a>
              )}

              <button
                onClick={onClose}
                aria-label="Close case study modal"
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                  isLight
                    ? 'bg-white border-zinc-300 text-zinc-900 hover:bg-zinc-100'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-100 hover:bg-zinc-800'
                }`}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Dedicated Independent Scroll Container */}
          <div
            ref={modalScrollRef}
            data-lenis-prevent="true"
            className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* LEFT COLUMN (7/12): Screening Theater + Media Strip */}
              <div className="lg:col-span-7 space-y-3.5 lg:sticky lg:top-0">
                <div
                  className={`relative w-full aspect-video rounded-2xl overflow-hidden border shadow-xl ${
                    isLight ? 'bg-zinc-100 border-zinc-200' : 'bg-[#050505] border-zinc-800'
                  }`}
                  style={{
                    boxShadow: `0 16px 40px -12px ${project.accentColor}26`,
                  }}
                >
                  {isHardwareBlueprint ? (
                    project.slug === 'auto-shed' ? (
                      <AutoShedBlueprint isLight={isLight} />
                    ) : (
                      <DigitalKeypadLockBlueprint isLight={isLight} />
                    )
                  ) : activeMedia === 'video' && hasVideo ? (
                    <video
                      src={project.assets.video}
                      poster={project.assets.hero}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : typeof activeMedia === 'number' && screens[activeMedia] ? (
                    <img
                      src={screens[activeMedia]}
                      alt={`${project.title} preview ${activeMedia + 1}`}
                      className="w-full h-full object-contain"
                    />
                  ) : project.assets.hero ? (
                    <img
                      src={project.assets.hero}
                      alt={`${project.title} hero`}
                      className="w-full h-full object-contain"
                    />
                  ) : null}
                </div>

                {/* Media Switcher Strip */}
                {(hasVideo || hasScreens) && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scroll-hide">
                    {hasVideo && (
                      <button
                        onClick={() => setActiveMedia('video')}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[11px] font-mono font-bold uppercase transition-all shrink-0 cursor-pointer ${
                          activeMedia === 'video'
                            ? isLight
                              ? 'bg-zinc-950 text-white border-zinc-950'
                              : 'bg-white text-black border-white'
                            : isLight
                              ? 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:bg-zinc-200'
                              : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Play size={12} />
                        <span>DEMO REEL</span>
                      </button>
                    )}

                    {screens.map((screenUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveMedia(idx)}
                        aria-label={`View screenshot ${idx + 1}`}
                        className={`relative w-16 h-10 rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                          activeMedia === idx
                            ? isLight
                              ? 'ring-2 ring-zinc-950 border-zinc-950 opacity-100'
                              : 'ring-2 ring-white border-white opacity-100'
                            : 'border-zinc-700/60 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={screenUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN (5/12): Editorial Engineering Breakdown */}
              <div className="lg:col-span-5 space-y-4">
                {/* 01 // Overview */}
                <div
                  className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${
                    isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-[#08080a] border-zinc-800/90'
                  }`}
                >
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase font-bold text-zinc-500">
                    01 // OVERVIEW
                  </span>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isLight ? 'text-zinc-700' : 'text-zinc-300'
                    }`}
                  >
                    {project.description}
                  </p>
                </div>

                {/* 02 // Problem */}
                {project.caseStudy?.problem && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${
                      isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-[#08080a] border-zinc-800/90'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-rose-500">
                      <AlertCircle size={15} />
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                        02 // THE PROBLEM
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? 'text-zinc-700' : 'text-zinc-300'
                      }`}
                    >
                      {project.caseStudy.problem}
                    </p>
                  </div>
                )}

                {/* 03 // Architecture & Solution */}
                {project.caseStudy?.solution && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${
                      isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-[#08080a] border-zinc-800/90'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-emerald-500">
                      <CheckCircle2 size={15} />
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                        03 // ARCHITECTURE &amp; SOLUTION
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? 'text-zinc-700' : 'text-zinc-300'
                      }`}
                    >
                      {project.caseStudy.solution}
                    </p>
                  </div>
                )}

                {/* 04 // Engineering Outcome */}
                {project.caseStudy?.result && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${
                      isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-[#08080a] border-zinc-800/90'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-amber-500">
                      <Sparkles size={15} />
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                        04 // ENGINEERING OUTCOME
                      </span>
                    </div>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? 'text-zinc-700' : 'text-zinc-300'
                      }`}
                    >
                      {project.caseStudy.result}
                    </p>
                  </div>
                )}

                {/* 05 // Tech Stack */}
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase font-bold text-zinc-500">
                    05 // TECHNOLOGY STACK
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border uppercase tracking-wider font-semibold ${
                          isLight
                            ? 'bg-zinc-100 text-zinc-900 border-zinc-300'
                            : 'bg-zinc-900 text-zinc-200 border-zinc-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Links (always accessible on mobile & dossier bottom) */}
                {(project.demo || project.github || project.link) && (
                  <div
                    className={`flex flex-wrap items-center gap-2.5 pt-4 border-t ${
                      isLight ? 'border-zinc-200' : 'border-zinc-800'
                    }`}
                  >
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-lg ${
                          isLight
                            ? 'bg-zinc-950 text-white border-zinc-950 hover:bg-zinc-800'
                            : 'bg-white text-black border-white hover:bg-zinc-200'
                        }`}
                      >
                        <span>VISIT LIVE DEPLOYMENT</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-sm ${
                          isLight
                            ? 'bg-white text-zinc-900 border-zinc-300 hover:bg-zinc-100'
                            : 'bg-zinc-900 text-zinc-200 border-zinc-800 hover:bg-zinc-800'
                        }`}
                      >
                        <Github size={14} />
                        <span>VIEW REPOSITORY</span>
                      </a>
                    )}

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-sm ${
                          isLight
                            ? 'bg-white text-zinc-900 border-zinc-300 hover:bg-zinc-100'
                            : 'bg-zinc-900 text-zinc-200 border-zinc-800 hover:bg-zinc-800'
                        }`}
                      >
                        <ExternalLink size={14} />
                        <span>LINKEDIN OVERVIEW</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="h-4" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
