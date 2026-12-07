import type { Project } from '../../data/projects';
import { AutoShedBlueprint, DigitalKeypadLockBlueprint } from './BlueprintDrawings';

interface ProjectGridProps {
  projects: Project[];
  isLight?: boolean;
  onOpenModal: (project: Project) => void;
}

export function ProjectGrid({ projects, onOpenModal }: ProjectGridProps) {
  return (
    <div className="w-full py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {projects.map((project) => {
          const thumbImage = project.assets.thumb || project.assets.hero;

          return (
            <article
              key={project.slug}
              className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-black hover:shadow-xl group"
            >
              <div className="flex flex-col flex-grow">
                <div
                  onClick={() => onOpenModal(project)}
                  className="aspect-[16/10] w-full rounded-2xl mb-5 overflow-hidden border border-neutral-200 bg-neutral-100 relative flex items-center justify-center cursor-pointer"
                >
                  {project.slug === 'auto-shed' ? (
                    <AutoShedBlueprint isLight={true} />
                  ) : project.slug === 'digital-keypad-lock' ? (
                    <DigitalKeypadLockBlueprint isLight={true} />
                  ) : thumbImage ? (
                    <img
                      src={thumbImage}
                      alt={`${project.title} thumbnail`}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                    />
                  ) : null}
                </div>

                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
                  {project.categoryLabel}
                </span>

                <h3
                  onClick={() => onOpenModal(project)}
                  className="text-xl font-black uppercase tracking-tight text-neutral-950 mb-2 cursor-pointer flex items-center justify-between"
                >
                  <span>{project.title}</span>
                  <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                </h3>

                <p className="text-sm text-neutral-600 leading-relaxed mb-5 line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenModal(project)}
                  className="px-4 py-2 rounded-full bg-black text-white text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition cursor-pointer"
                >
                  Case Study ↗
                </button>

                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full border border-neutral-300 text-neutral-800 hover:border-black transition"
                    >
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full border border-neutral-300 text-neutral-800 hover:border-black transition"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
