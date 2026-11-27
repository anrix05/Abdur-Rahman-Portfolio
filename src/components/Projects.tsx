import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Github,
  Eye,
  Layers,
  Box,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { projects } from '../data/projects';
import { ProjectModal } from './showcase/ProjectModal';
import { CoverflowCarousel } from './showcase/CoverflowCarousel';
import { ProjectGrid } from './showcase/ProjectGrid';
import { useFitTitle } from '../utils/useFitTitle';
import type { Project } from '../data/projects';

export default function Projects() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [is3DMode, setIs3DMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return false;
    }
    return true;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const activeProject = projects[activeIndex] || projects[0];

  const titleFontSize = useFitTitle(activeProject.title, titleRef);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalProject) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' && activeIndex < projects.length - 1) {
        setActiveIndex((prev) => Math.min(projects.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter') {
        setModalProject(activeProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, activeProject, modalProject]);

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(projects.length).padStart(2, '0');

  return (
    <section className="relative w-full pt-0 pb-12 sm:pb-16 scroll-mt-24 [perspective:1400px]">
      {/* Compact Header */}
      <motion.div
        initial={{ opacity: 0, rotateX: 10, y: 28, z: -50 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`mb-5 sm:mb-7 border-b pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 w-full will-change-transform ${
          isLight ? 'border-zinc-200' : 'border-zinc-800'
        }`}
      >
        <div>
          <span
            className={`text-[clamp(10px,2.5vw,12px)] font-mono tracking-[0.25em] uppercase font-semibold ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            04 / SELECTED WORKS
          </span>
          <h2
            className={`font-display font-extrabold text-[clamp(1.5rem,5vw,2.65rem)] tracking-[0.04em] sm:tracking-[0.08em] uppercase mt-1 leading-tight break-words ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}
          >
            PORTFOLIO
          </h2>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <p
            className={`hidden md:inline-block text-[11px] font-mono tracking-widest uppercase ${
              isLight ? 'text-zinc-600 font-medium' : 'text-zinc-400'
            }`}
          >
            {is3DMode ? '3D SCREENING STAGE' : 'CURATED BENTO GRID'}
          </p>

          <button
            onClick={() => setIs3DMode(!is3DMode)}
            aria-label="Toggle between 3D Coverflow and Grid views"
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border shadow-lg cursor-pointer ${
              isLight
                ? 'bg-white text-zinc-950 border-zinc-300 hover:bg-zinc-950 hover:text-white'
                : 'bg-[#0c0c0e] text-white border-zinc-800 hover:bg-white hover:text-black hover:border-white'
            }`}
          >
            {is3DMode ? <Box size={14} /> : <Layers size={14} />}
            <span>{is3DMode ? 'GRID VIEW' : '3D VIEW'}</span>
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                isLight ? 'bg-zinc-100 text-zinc-800' : 'bg-zinc-800 text-zinc-200'
              }`}
            >
              SWITCH
            </span>
          </button>
        </div>
      </motion.div>

      {is3DMode ? (
        /* Unified Cinema Screening Room Container — fits Stage + Info Console inside one laptop viewport */
        <div
          className={`w-full max-w-7xl mx-auto rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden transition-colors duration-300 ${
            isLight
              ? 'bg-white border-zinc-200 text-zinc-950 shadow-zinc-200/60'
              : 'bg-[#0c0c0e] border-zinc-800 text-white shadow-black'
          }`}
        >
          {/* Quick-Select Filmstrip Project Index */}
          <div
            className={`px-3 sm:px-6 py-2.5 border-b flex items-center gap-1.5 overflow-x-auto scroll-hide ${
              isLight ? 'border-zinc-200 bg-zinc-50/80' : 'border-zinc-800/80 bg-black/40'
            }`}
          >
            {projects.map((p, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to project ${idx + 1}: ${p.title}`}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[10px] tracking-wider uppercase transition-all cursor-pointer border ${
                    isSelected
                      ? isLight
                        ? 'bg-zinc-950 text-white border-zinc-950 font-bold'
                        : 'bg-white text-black border-white font-bold'
                      : isLight
                        ? 'bg-transparent text-zinc-600 border-transparent hover:bg-zinc-200/70 hover:text-zinc-950'
                        : 'bg-transparent text-zinc-400 border-transparent hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  <span className={isSelected ? 'text-amber-500' : 'text-zinc-500'}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{p.title}</span>
                </button>
              );
            })}
          </div>

          {/* TOP: Compact 3D Coverflow Stage */}
          <div className="w-full relative">
            <CoverflowCarousel
              projects={projects}
              activeIndex={activeIndex}
              isLight={isLight}
              onSelectIndex={(idx) => setActiveIndex(idx)}
              onOpenModal={(proj) => setModalProject(proj)}
            />
          </div>

          {/* BOTTOM: Integrated Project Info Console (rounded-2xl border p-5 preserved for QA hooks) */}
          <div
            className={`w-full border-t rounded-2xl sm:rounded-3xl border p-5 sm:p-6 lg:p-7 transition-colors duration-300 ${
              isLight
                ? 'bg-zinc-50/70 border-zinc-200 text-zinc-950'
                : 'bg-[#08080a] border-zinc-800/90 text-white'
            }`}
          >
            {/* Controls Row: Arrows, Frame Counter & Accent Status */}
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-zinc-200/70 dark:border-zinc-800/80">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className={`p-2 rounded-xl border transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    isLight
                      ? 'bg-white text-zinc-950 border-zinc-300 hover:bg-zinc-100'
                      : 'bg-zinc-900 text-white border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  <ChevronLeft size={15} />
                </button>

                <button
                  onClick={() => setActiveIndex((prev) => Math.min(projects.length - 1, prev + 1))}
                  disabled={activeIndex === projects.length - 1}
                  aria-label="Next project"
                  className={`p-2 rounded-xl border transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    isLight
                      ? 'bg-white text-zinc-950 border-zinc-300 hover:bg-zinc-100'
                      : 'bg-zinc-900 text-white border-zinc-800 hover:bg-zinc-800'
                  }`}
                >
                  <ChevronRight size={15} />
                </button>

                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tracking-widest uppercase border tabular-nums ${
                    isLight
                      ? 'bg-white text-zinc-950 border-zinc-300'
                      : 'bg-black text-white border-zinc-800'
                  }`}
                >
                  {formattedIndex} / {formattedTotal}
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                <span>CLICK CARD OR PRESS ENTER FOR CASE STUDY</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
              >
                {/* Left Column: Category, Flagship, Dynamic Fitted Title & Description */}
                <div className="lg:col-span-7 flex flex-col gap-2 min-w-0 max-w-full overflow-hidden">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[clamp(10px,2.5vw,11px)] font-mono uppercase tracking-[0.2em] font-bold ${
                        isLight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {activeProject.categoryLabel}
                    </span>
                    {activeProject.featured && (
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

                  <h3
                    ref={titleRef}
                    onClick={() => setModalProject(activeProject)}
                    style={{
                      fontSize: titleFontSize,
                      wordBreak: 'normal',
                      overflowWrap: 'break-word',
                      hyphens: 'none',
                      textWrap: 'balance',
                      maxWidth: '100%',
                    }}
                    className="font-display font-extrabold uppercase tracking-[0.02em] leading-[1.05] cursor-pointer hover:opacity-80 transition-opacity min-w-0 max-w-full"
                  >
                    {activeProject.title}
                  </h3>

                  <p
                    className={`text-[clamp(0.8rem,2.8vw,0.875rem)] font-sans leading-relaxed line-clamp-2 sm:line-clamp-3 ${
                      isLight ? 'text-zinc-700' : 'text-zinc-300'
                    }`}
                  >
                    {activeProject.description}
                  </p>
                </div>

                {/* Right Column: Tech Tags & Action Buttons */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-3.5 h-full">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border uppercase tracking-wider font-semibold ${
                          isLight
                            ? 'bg-white text-zinc-800 border-zinc-300'
                            : 'bg-zinc-900 text-zinc-300 border-zinc-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      onClick={() => setModalProject(activeProject)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-lg cursor-pointer ${
                        isLight
                          ? 'bg-zinc-950 text-white border-zinc-950 hover:bg-zinc-800'
                          : 'bg-white text-black border-white hover:bg-zinc-200'
                      }`}
                    >
                      <Eye size={13} />
                      <span>CASE STUDY</span>
                    </button>

                    {activeProject.demo && (
                      <a
                        href={activeProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-sm ${
                          isLight
                            ? 'bg-white text-zinc-950 border-zinc-300 hover:border-zinc-950'
                            : 'bg-zinc-900 text-white border-zinc-800 hover:border-zinc-600'
                        }`}
                      >
                        <span>LIVE</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all border shadow-sm ${
                          isLight
                            ? 'bg-white text-zinc-800 border-zinc-300 hover:text-zinc-950 hover:border-zinc-950'
                            : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-white hover:border-zinc-600'
                        }`}
                      >
                        <Github size={14} />
                        <span>CODE</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <ProjectGrid
          projects={projects}
          isLight={isLight}
          onOpenModal={(proj) => setModalProject(proj)}
        />
      )}

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        isLight={isLight}
      />
    </section>
  );
}
