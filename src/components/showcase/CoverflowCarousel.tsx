import React, { useRef } from 'react';
import type { Project } from '../../data/projects';
import { ProjectCardFrame } from './ProjectCardFrame';
import { TiltCard } from '../common/TiltCard';

interface CoverflowCarouselProps {
  projects: Project[];
  activeIndex: number;
  isLight: boolean;
  onSelectIndex: (index: number) => void;
  onOpenModal: (project: Project) => void;
}

export function CoverflowCarousel({
  projects,
  activeIndex,
  isLight,
  onSelectIndex,
  onOpenModal,
}: CoverflowCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragDistance = useRef<number>(0);

  const activeProject = projects[activeIndex] || projects[0];
  const total = projects.length;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragDistance.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignored if pointer capture not supported
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      dragDistance.current = e.clientX - dragStartX.current;
    }
  };

  const handlePointerUp = () => {
    if (dragStartX.current !== null) {
      const threshold = 40;
      if (dragDistance.current < -threshold && activeIndex < total - 1) {
        onSelectIndex(activeIndex + 1);
      } else if (dragDistance.current > threshold && activeIndex > 0) {
        onSelectIndex(activeIndex - 1);
      }
    }
    dragStartX.current = null;
    dragDistance.current = 0;
  };

  return (
    <div
      ref={containerRef}
      data-cursor="CAROUSEL"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: 'pan-y' }}
      className="relative w-full h-[290px] sm:h-[330px] lg:h-[360px] overflow-hidden [perspective:1800px] select-none py-3 flex items-center justify-center"
    >
      {/* Subtle Cinema Stage Spotlight behind Active Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-700"
      >
        <div
          className="w-[380px] h-[220px] rounded-full blur-[95px] transition-colors duration-700"
          style={{
            backgroundColor: activeProject.accentColor,
            opacity: isLight ? 0.14 : 0.2,
          }}
        />
      </div>

      {/* 3D Preserve Track with Circular Flanking (no empty void on either side) */}
      <div className="w-full h-full relative [transform-style:preserve-3d] flex items-center justify-center">
        {projects.map((project, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const isVisible = Math.abs(offset) <= 2;
          const isActive = offset === 0;

          if (!isVisible) {
            return (
              <div
                key={project.slug}
                aria-hidden="true"
                style={{
                  opacity: 0,
                  visibility: 'hidden',
                  pointerEvents: 'none',
                }}
                className="absolute inset-x-0 w-[82vw] max-w-[490px] h-[240px] sm:h-[280px] lg:h-[310px] mx-auto"
              />
            );
          }

          const translateX = offset * 62;
          const translateZ = -Math.abs(offset) * 230;
          const rotateY = offset * -34;
          const scale = Math.max(0.7, 1 - Math.abs(offset) * 0.15);
          const opacity = isActive ? 1 : Math.max(0.25, 0.72 - Math.abs(offset) * 0.24);
          const zIndex = 30 - Math.abs(offset) * 5;

          const cardTransform = `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;

          return (
            <div
              key={project.slug}
              onClick={(e) => {
                e.stopPropagation();
                if (isActive) {
                  onOpenModal(project);
                } else {
                  onSelectIndex(idx);
                }
              }}
              style={{
                transform: cardTransform,
                opacity,
                zIndex,
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out',
                transformStyle: 'preserve-3d',
              }}
              className="absolute w-[82vw] max-w-[490px] h-[240px] sm:h-[280px] lg:h-[310px] cursor-pointer will-change-transform"
            >
              {isActive ? (
                <TiltCard
                  maxTilt={8}
                  style={{
                    boxShadow: `0 0 40px ${project.accentColor}2e, 0 18px 40px rgba(0,0,0,0.45)`,
                  }}
                  className="w-full h-full rounded-2xl"
                >
                  <ProjectCardFrame
                    project={project}
                    isActive={true}
                    isLight={isLight}
                    onClick={() => onOpenModal(project)}
                  />
                </TiltCard>
              ) : (
                <div className="w-full h-full pointer-events-auto">
                  <ProjectCardFrame
                    project={project}
                    isActive={false}
                    isLight={isLight}
                    onClick={() => onSelectIndex(idx)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Seamless Edge Gradient Masks matching the Screening Room surface */}
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r to-transparent z-40 ${
          isLight ? 'from-white' : 'from-[#0c0c0e]'
        }`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l to-transparent z-40 ${
          isLight ? 'from-white' : 'from-[#0c0c0e]'
        }`}
      />
    </div>
  );
}
