import { useEffect, useRef, useState } from 'react';
import type { Project } from '../../data/projects';
import { AutoShedBlueprint, DigitalKeypadLockBlueprint } from './BlueprintDrawings';

interface WorksWheelProps {
  projects: Project[];
  onOpenModal: (project: Project) => void;
}

const CARD_H = 0.38;
const CARD_MAX_W = 0.34;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE = 0.115;
const CULL = 1.6;

const WHEEL_UNITS = 360;
const DRAG_UNITS = 320;
const SETTLE = 140;
const EASE = 0.14;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (deg: number) => (deg * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(ringDeg: number, drumDeg: number, ringR: number, drumR: number, bow: number, m: number) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({ projects, onOpenModal }: WorksWheelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileStripRef = useRef<HTMLDivElement>(null);
  const mobilePillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const strip = mobileStripRef.current;
    const pill = mobilePillRefs.current[activeIndex];
    if (!strip || !pill) return;
    const targetLeft = pill.offsetLeft - strip.clientWidth / 2 + pill.offsetWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeIndex]);

  const count = projects.length;
  const last = Math.max(count - 1, 0);

  const stateRef = useRef({
    turn: 0,
    target: 0,
    active: 0,
    isPointerDown: false,
    dragStartY: 0,
    dragDelta: 0,
    wake: undefined as (() => void) | undefined,
    metrics: {
      cardW: 300,
      cardH: 207,
      ringR: 236,
      ringScale: 0.4,
      drumR: 460,
      bow: 376,
      depth: 560,
      title: 24,
    },
  });

  const to = (next: number) => {
    stateRef.current.target = clamp(next, 0, last + 1);
    stateRef.current.wake?.();
  };

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let isVisible = true;
    let isRunning = false;
    let settlingTimer: ReturnType<typeof setTimeout> | null = null;

    const draw = () => {
      frameId = 0;
      isRunning = false;
      if (!isVisible) return;

      const s = stateRef.current;
      const gap = s.target - s.turn;
      if (Math.abs(gap) < 0.0005) {
        s.turn = s.target;
      } else {
        s.turn += gap * (reduced ? 1 : EASE);
      }

      const t = s.turn;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      const { ringR, ringScale, drumR, bow } = s.metrics;

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          card.style.transform = place(d * (360 / count), drumDeg, ringR, drumR, bow, m);
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? '0' : '1';
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = faceRefs.current[i];
        if (face) {
          face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
        }
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);

      const near = clamp(Math.round(pos), 0, last);
      if (near !== s.active) {
        s.active = near;
        setActiveIndex(near);
      }

      // Only keep rAF alive while animating toward target
      if (Math.abs(s.target - s.turn) >= 0.0005) {
        isRunning = true;
        frameId = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!isVisible || isRunning) return;
      isRunning = true;
      frameId = requestAnimationFrame(draw);
    };
    stateRef.current.wake = wake;

    const computeMetrics = () => {
      const w = stageEl.clientWidth || 800;
      const h = stageEl.clientHeight || 600;
      const isMobile = w < 768;
      const maxWFactor = isMobile ? 0.62 : CARD_MAX_W;
      const hFactor = isMobile ? 0.34 : CARD_H;
      const cardW = Math.min(h * hFactor * CARD_RATIO, w * maxWFactor);
      const cardH = cardW / CARD_RATIO;
      const drumR = cardH * DRUM;
      const ringR = isMobile ? Math.min(cardH * RING_R, w * 0.32) : cardH * RING_R;
      const ringScale = count
        ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
        : 1;

      const m = {
        cardW,
        cardH,
        ringR,
        ringScale,
        drumR,
        bow: cardH * BOW,
        depth: cardH * LENS,
        title: Math.max(22, cardH * TITLE),
      };
      stateRef.current.metrics = m;

      stageEl.style.perspective = `${m.depth}px`;
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.width = `${m.cardW}px`;
        card.style.height = `${m.cardH}px`;
        card.style.marginLeft = `${-m.cardW / 2}px`;
        card.style.marginTop = `${-m.cardH / 2}px`;
      });

      if (labelRef.current) labelRef.current.style.fontSize = `${m.title}px`;
      if (titleRef.current) titleRef.current.style.fontSize = `${m.title * 0.9}px`;
      wake();
    };

    computeMetrics();
    const ro = new ResizeObserver(computeMetrics);
    ro.observe(stageEl);

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) wake();
    });
    io.observe(stageEl);

    const onWheel = (event: WheelEvent) => {
      const delta = event.deltaY;
      const next = stateRef.current.target + delta / WHEEL_UNITS;
      if (next > 0 && next < last + 1) {
        event.preventDefault();
        event.stopPropagation();
      }
      to(next);
      if (settlingTimer) clearTimeout(settlingTimer);
      settlingTimer = setTimeout(() => {
        to(Math.round(stateRef.current.target));
      }, SETTLE);
    };

    stageEl.addEventListener('wheel', onWheel, { passive: false });
    wake();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      ro.disconnect();
      io.disconnect();
      stageEl.removeEventListener('wheel', onWheel);
      if (settlingTimer) clearTimeout(settlingTimer);
    };
  }, [count, last]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.isPointerDown = true;
    stateRef.current.dragStartY = e.clientY;
    stateRef.current.dragDelta = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isPointerDown) return;
    const diff = s.dragStartY - e.clientY;
    s.dragDelta += Math.abs(diff);
    if (s.dragDelta > 6) {
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    }
    to(s.target + diff / DRAG_UNITS);
    s.dragStartY = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isPointerDown) return;
    s.isPointerDown = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (s.target > 1) {
      to(Math.round(s.target));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      to(Math.round(stateRef.current.target) + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      to(Math.round(stateRef.current.target) - 1);
    }
  };

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section
      aria-label="Works '26"
      className="relative w-full h-[560px] sm:h-[640px] min-h-[24rem] overflow-hidden select-none bg-transparent text-neutral-900"
    >
      {/* Perspective Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label="Works '26"
        aria-activedescendant={`works-wheel-${activeIndex}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:-outline-offset-4 active:cursor-grabbing"
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {projects.map((project, i) => (
            <div
              key={project.slug}
              id={`works-wheel-${i}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              role="option"
              aria-selected={i === activeIndex}
              onClick={() => {
                if (stateRef.current.dragDelta > 6) return;
                if (stateRef.current.active === i && stateRef.current.turn > 0.5) {
                  onOpenModal(project);
                } else {
                  to(i + 1);
                }
              }}
              className="group absolute cursor-pointer pointer-events-auto [backface-visibility:hidden]"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
            >
              <div
                ref={(el) => {
                  faceRefs.current[i] = el;
                }}
                className="relative block w-full h-full overflow-hidden rounded-2xl bg-white border border-neutral-300/80 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_28px_50px_-10px_rgba(0,0,0,0.22)] hover:border-neutral-500"
                style={{ willChange: 'transform', transformOrigin: 'center center' }}
              >
                {project.slug === 'auto-shed' ? (
                  <AutoShedBlueprint isLight={true} />
                ) : project.slug === 'digital-keypad-lock' ? (
                  <DigitalKeypadLockBlueprint isLight={true} />
                ) : project.assets.hero ? (
                  <img
                    src={project.assets.hero}
                    alt={project.title}
                    draggable={false}
                    loading="eager"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                ) : null}

                {/* Subtle bottom gradient + View button */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="pointer-events-none absolute left-2.5 bottom-2.5 right-2.5 sm:left-3.5 sm:bottom-3.5 sm:right-3.5 flex items-center justify-between gap-2">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-white drop-shadow-sm font-semibold truncate">
                    {project.title}
                  </span>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal(project);
                    }}
                    className="pointer-events-auto shrink-0 whitespace-nowrap bg-white/95 text-neutral-900 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full uppercase tracking-wider shadow-sm inline-flex items-center gap-1 hover:scale-105 transition-transform cursor-pointer"
                  >
                    View ↗
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Center Ring Label ("Works '26") */}
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center tracking-tight font-black uppercase text-center text-neutral-900 select-none z-10 transition-opacity duration-300"
      >
        Works &apos;26
      </div>

      {/* Front-Card Title (centered top on mobile, left-aligned on desktop) */}
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 text-center md:text-left md:translate-x-0 md:top-1/2 md:left-[6%] md:-translate-y-1/2 tracking-tight font-black uppercase text-neutral-900 opacity-0 select-none z-10 max-w-[90%] md:max-w-[36%] leading-[1.05]"
      >
        {activeProject?.title}
      </div>

      {/* Desktop Right-Hand Side Index List */}
      <ol className="hidden md:block text-neutral-500 absolute top-[7%] right-[3%] text-right leading-[1.75] z-20 space-y-0.5 select-none font-mono">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              onClick={() => to(i + 1)}
              className={`cursor-pointer transition-all duration-200 text-xs tracking-wider outline-none block ml-auto ${
                i === activeIndex
                  ? 'text-neutral-900 font-bold scale-105 underline decoration-2 underline-offset-4'
                  : 'text-neutral-400 hover:text-neutral-900'
              }`}
            >
              {p.title}
            </button>
          </li>
        ))}
      </ol>

      {/* Mobile Bottom Horizontal Project Index Strip */}
      <div
        className="md:hidden absolute bottom-14 left-0 right-0 z-20 px-4"
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <div
          ref={mobileStripRef}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 touch-pan-x"
        >
          {projects.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => {
                mobilePillRefs.current[i] = el;
              }}
              type="button"
              onClick={() => to(i + 1)}
              className={`shrink-0 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                i === activeIndex
                  ? 'bg-neutral-900 text-white border-neutral-900 font-bold'
                  : 'bg-white/90 text-neutral-500 border-neutral-200 hover:text-neutral-900'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Helper Pill */}
      <div className="pointer-events-none absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-neutral-200 shadow-sm backdrop-blur-md text-[10px] md:text-[11px] font-mono text-neutral-600 uppercase tracking-wider whitespace-nowrap">
        <svg className="w-3 h-3 text-neutral-500 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>SCROLL OR DRAG DRUM TO CYCLE</span>
      </div>
    </section>
  );
}
