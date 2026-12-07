import { useState } from 'react';
import { projects } from '../data/projects';
import FlexCarousel from './showcase/FlexCarousel';
import { WorksWheel } from './showcase/WorksWheel';
import { ProjectGrid } from './showcase/ProjectGrid';
import { ProjectModal } from './showcase/ProjectModal';
import type { Project } from '../data/projects';

export default function Projects() {
  const [showGrid, setShowGrid] = useState(false);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  // Visual projects with hero screenshots for the WebGL Liquid-Bend FlexCarousel
  const visualProjects = projects.filter((p) => Boolean(p.assets.hero));
  const flexItems = visualProjects.map((p) => ({
    src: p.assets.hero as string,
    alt: p.title,
    title: p.title,
    subtitle: p.categoryLabel,
    description: p.description,
    link: p.demo || p.github || p.link,
  }));

  return (
    <div className="w-full">
      {/* SECTION A: FEATURED PROJECT (Echo WebGL Liquid-Bend FlexCarousel) */}
      <section
        className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 pt-16 md:pt-20 pb-10"
        data-purpose="featured-projects"
      >
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-neutral-500 block mb-1">
              SELECTED WORKS · 2024 — 2026
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-neutral-900">
              FEATURED PROJECT
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full border border-neutral-300 bg-white text-xs font-bold uppercase tracking-wider text-neutral-800 hover:border-black transition cursor-pointer shadow-sm"
          >
            {showGrid ? 'BACK TO 3D SHOWCASE' : 'VIEW ALL IN GRID'}
          </button>
        </div>

        {showGrid ? (
          <ProjectGrid
            projects={projects}
            isLight={true}
            onOpenModal={(proj) => setModalProject(proj)}
          />
        ) : (
          <div className="w-full h-[380px] sm:h-[480px] md:h-[560px] rounded-3xl border border-neutral-200 bg-[#EFEFEF] overflow-hidden shadow-inner relative">
            <FlexCarousel
              items={flexItems}
              preset="liquid"
              intro="rise"
              cardHeight={0.58}
              gap={16}
              squeeze={0.22}
              focusOnClick={true}
              captions={true}
              captureWheel={true}
              onSelect={(index: number) => {
                const selected = visualProjects[index];
                if (selected) setModalProject(selected);
              }}
            />
          </div>
        )}
      </section>

      {/* SECTION B: 3D WORKS WHEEL DRUM REEL (All 9 Projects incl. Hardware Schematics) */}
      {!showGrid && (
        <section
          className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 py-14 md:py-16"
          data-purpose="landing-pages-featured-projects"
        >
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-neutral-500 block mb-1">
                SOFTWARE, MOBILE &amp; EMBEDDED HARDWARE
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-neutral-900">
                WORKS ARCHIVE
              </h2>
            </div>
          </div>

          <WorksWheel projects={projects} onOpenModal={(proj) => setModalProject(proj)} />
        </section>
      )}

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        isLight={true}
      />
    </div>
  );
}
