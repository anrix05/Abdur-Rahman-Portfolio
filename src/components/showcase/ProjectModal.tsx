import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projects';
import { AutoShedBlueprint, DigitalKeypadLockBlueprint } from './BlueprintDrawings';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  isLight?: boolean;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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

  useEffect(() => {
    if (project) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement | null;
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;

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
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Editorial Monograph Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92dvh] bg-white text-neutral-900 rounded-[28px] sm:rounded-[32px] border border-neutral-200 shadow-2xl z-10 flex flex-col overflow-hidden focus:outline-none"
        >
          {/* Minimal Editorial Header */}
          <div className="relative flex items-center justify-between gap-4 px-6 sm:px-9 py-5 sm:py-6 border-b border-neutral-100 shrink-0">
            <div className="min-w-0">
              <span className="block text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-neutral-400 mb-1">
                {project.categoryLabel}
              </span>
              <h2
                id="modal-project-title"
                className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950 leading-none"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 hover:border-black hover:text-black hover:bg-neutral-50 transition-colors cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Scrollable Monograph Body */}
          <div
            ref={modalScrollRef}
            className="flex-1 overflow-y-auto no-scrollbar px-6 sm:px-9 py-6 sm:py-7 space-y-7"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Primary Media Stage */}
            <div className="space-y-3">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                {isHardwareBlueprint ? (
                  project.slug === 'auto-shed' ? (
                    <AutoShedBlueprint isLight={true} />
                  ) : (
                    <DigitalKeypadLockBlueprint isLight={true} />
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
                    className="w-full h-full object-contain bg-neutral-50"
                  />
                ) : project.assets.hero ? (
                  <img
                    src={project.assets.hero}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-contain bg-neutral-50"
                  />
                ) : null}
              </div>

              {/* Clean Monochrome Media Switcher */}
              {(hasVideo || hasScreens) && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {hasVideo && (
                    <button
                      type="button"
                      onClick={() => setActiveMedia('video')}
                      className={`px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                        activeMedia === 'video'
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-neutral-600 border-neutral-300 hover:border-black hover:text-black'
                      }`}
                    >
                      DEMO VIDEO
                    </button>
                  )}

                  {screens.map((screenUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveMedia(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`relative w-16 h-10 rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                        activeMedia === idx
                          ? 'border-black ring-2 ring-black/20 opacity-100'
                          : 'border-neutral-200 opacity-60 hover:opacity-100'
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

            {/* Lead Summary */}
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-3xl">
              {project.description}
            </p>

            {/* Swiss Typographic Hairline Specification Rows (no colored icon boxes) */}
            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {project.caseStudy?.problem && (
                <div className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-3 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-400">
                    CHALLENGE
                  </div>
                  <div className="sm:col-span-9 text-sm text-neutral-700 leading-relaxed">
                    {project.caseStudy.problem}
                  </div>
                </div>
              )}

              {project.caseStudy?.solution && (
                <div className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-3 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-400">
                    APPROACH
                  </div>
                  <div className="sm:col-span-9 text-sm text-neutral-700 leading-relaxed">
                    {project.caseStudy.solution}
                  </div>
                </div>
              )}

              {project.caseStudy?.result && (
                <div className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <div className="sm:col-span-3 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-400">
                    OUTCOME
                  </div>
                  <div className="sm:col-span-9 text-sm text-neutral-900 font-medium leading-relaxed">
                    {project.caseStudy.result}
                  </div>
                </div>
              )}

              <div className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start">
                <div className="sm:col-span-3 text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-neutral-400 pt-1">
                  STACK
                </div>
                <div className="sm:col-span-9 flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-neutral-100 border border-neutral-200 text-neutral-800 text-[11px] font-semibold rounded-full uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Clean Monochrome Footer Actions */}
            {(project.demo || project.github || project.link) && (
              <div className="flex flex-wrap items-center gap-3 pt-1 pb-2">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all shadow-md"
                  >
                    <span>Visit Live Site ↗</span>
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-neutral-300 bg-white text-neutral-900 text-xs font-bold uppercase tracking-wider hover:border-black transition-all"
                  >
                    <span>GitHub Repository ↗</span>
                  </a>
                )}

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-neutral-300 bg-white text-neutral-900 text-xs font-bold uppercase tracking-wider hover:border-black transition-all"
                  >
                    <span>Overview ↗</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
