import { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  {
    id: 'nexalink',
    phase: 'SIH25017 // ALUMNI PLATFORM',
    date: '2025 — PRESENT',
    org: 'NEXALINK · VIDYALANKAR INST. OF TECH',
    role: 'FULL-STACK\nDEVELOPER',
    summary:
      'Engineered a centralized alumni data management and engagement platform for Smart India Hackathon (SIH25017) with role-based access, verified mentorship matching, and real-time messaging.',
    milestones: [
      { label: 'SECURITY', text: 'Hardened Supabase backend with Row Level Security across 17 tables' },
      { label: 'AUDITABILITY', text: 'Implemented tamper-evident hash-chained institutional audit logs' },
      { label: 'STACK', text: 'React 19, TypeScript, Tailwind CSS, Supabase & Framer Motion' },
    ],
    targetProgress: 0.28,
  },
  {
    id: 'graveyard',
    phase: 'INDEPENDENT // MARKETPLACE',
    date: '2025 — 2026',
    org: 'THE GRAVEYARD (FOUNDER)',
    role: 'FOUNDER &\nFULL-STACK DEV',
    summary:
      'Designed and shipped a marketplace and codebase vault where developers buy, sell, or adopt abandoned side projects with tombstone post-mortems and verified commit histories.',
    milestones: [
      { label: 'PIPELINE', text: 'Built a zip-inspecting publish wizard with GitHub-verified commit data' },
      { label: 'COMMERCE', text: 'Integrated Razorpay checkout & escrow-ready asset handoff flows' },
      { label: 'STACK', text: 'Next.js 16, React 19, TypeScript, Supabase & Framer Motion' },
    ],
    targetProgress: 0.52,
  },
  {
    id: 'loveconnect',
    phase: 'MOBILE // OFFLINE-FIRST',
    date: 'JAN 2025 — PRESENT',
    org: 'LOVE CONNECT (INDEPENDENT)',
    role: 'FULL-STACK\nMOBILE ENGINEER',
    summary:
      'Sole engineer behind a cross-platform mobile app pairing Firebase Realtime Database live sync with on-device SQLite persistence and layered biometric privacy controls.',
    milestones: [
      { label: 'SYNC ENGINE', text: 'Dual-database architecture with instant offline-first SQLite fallback' },
      { label: 'PRIVACY', text: 'Biometric authentication & granular user-controlled privacy gates' },
      { label: 'DELIVERY', text: 'Shipped 8+ core feature modules with React Native, Redux & Cloud Functions' },
    ],
    targetProgress: 0.76,
  },
  {
    id: 'education',
    phase: 'CREATIVE & ACADEMICS',
    date: '2019 — 2028',
    org: '7 YRS VIDEO EDITING · VIT B.TECH ECS',
    role: 'EDITOR &\nECS ENGINEER',
    summary:
      'Seven years of video and content editing (2019–2026) combined with B.Tech in Electronics & Computer Science at Vidyalankar Institute of Technology (2024–2028).',
    milestones: [
      { label: 'VISUAL CRAFT', text: '7 years of pacing, narrative hierarchy, and motion design discipline' },
      { label: 'CERTIFIED', text: 'NPTEL Java & TCS iON Software Development frameworks' },
      { label: 'HARDWARE', text: 'Raspberry Pi kiosks (V Notice), Arduino & ATmega328P embedded builds' },
    ],
    targetProgress: 0.98,
  },
];

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tickerTopRef = useRef<HTMLDivElement>(null);
  const tickerBottomRef = useRef<HTMLDivElement>(null);
  const hudProgressRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState('ORIGIN & FOUNDATIONS');
  const [activeChapterIdx, setActiveChapterIdx] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let currentTranslateX = 0;
    let targetTranslateX = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = 0;
    let isTicking = false;
    let lastPhase = 'ORIGIN & FOUNDATIONS';
    let lastChapterIdx = -1;
    let dims = { isDesktop: false, totalDist: 1, maxTranslate: 0 };

    const measure = () => {
      const isDesktop = window.innerWidth >= 768;
      const totalDist = Math.max(1, section.offsetHeight - window.innerHeight);
      const maxTranslate = isDesktop ? Math.max(0, stage.scrollWidth - window.innerWidth) : 0;
      dims = { isDesktop, totalDist, maxTranslate };
      if (!isDesktop) {
        stage.style.transform = 'none';
      }
    };

    measure();

    const renderFrame = () => {
      isTicking = false;
      if (!dims.isDesktop) {
        stage.style.transform = 'none';
        return;
      }

      currentProgress += (targetProgress - currentProgress) * 0.12;
      currentTranslateX += (targetTranslateX - currentTranslateX) * 0.12;

      stage.style.transform = `translate3d(${currentTranslateX.toFixed(2)}px, 0, 0)`;

      if (tickerTopRef.current) {
        tickerTopRef.current.style.transform = `translate3d(${(currentTranslateX * 0.3).toFixed(2)}px, 0, 0)`;
      }
      if (tickerBottomRef.current) {
        tickerBottomRef.current.style.transform = `translate3d(${(-currentTranslateX * 0.22).toFixed(2)}px, 0, 0)`;
      }
      if (hudProgressRef.current) {
        hudProgressRef.current.style.width = `${(currentProgress * 100).toFixed(1)}%`;
      }

      if (Math.abs(targetTranslateX - currentTranslateX) > 0.5 || Math.abs(targetProgress - currentProgress) > 0.002) {
        isTicking = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onScroll = () => {
      if (!dims.isDesktop) return;

      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const clamped = Math.min(Math.max(scrolled / dims.totalDist, 0), 1);

      targetProgress = clamped;
      targetTranslateX = -clamped * dims.maxTranslate;

      let nextPhase = 'ORIGIN & FOUNDATIONS';
      let nextIdx = -1;
      if (clamped >= 0.18 && clamped < 0.42) {
        nextPhase = CHAPTERS[0].phase;
        nextIdx = 0;
      } else if (clamped >= 0.42 && clamped < 0.66) {
        nextPhase = CHAPTERS[1].phase;
        nextIdx = 1;
      } else if (clamped >= 0.66 && clamped < 0.88) {
        nextPhase = CHAPTERS[2].phase;
        nextIdx = 2;
      } else if (clamped >= 0.88) {
        nextPhase = CHAPTERS[3].phase;
        nextIdx = 3;
      }

      // Only trigger React re-render when discrete chapter changes (not every scroll pixel!)
      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        setActivePhase(nextPhase);
      }
      if (nextIdx !== lastChapterIdx) {
        lastChapterIdx = nextIdx;
        setActiveChapterIdx(nextIdx);
      }

      if (!isTicking) {
        isTicking = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const jumpToProgress = (target: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const totalDist = section.offsetHeight - window.innerHeight;
    if (totalDist <= 0) return;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + totalDist * target,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#070709] text-white overflow-visible md:h-[320vh]"
      data-purpose="experience-section"
    >
      {/* Desktop Sticky Horizontal Theater / Mobile Vertical Flow */}
      <div className="md:sticky md:top-0 w-full md:h-[100dvh] md:overflow-hidden bg-[#070709] flex flex-col justify-between select-none">
        {/* Subtle Dot Matrix Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Counter-drifting Ambient Running Tickers (Desktop) */}
        <div className="hidden md:flex absolute inset-0 flex-col justify-around pointer-events-none overflow-hidden opacity-[0.035]">
          <div
            ref={tickerTopRef}
            className="whitespace-nowrap font-black uppercase text-[13vw] tracking-tighter will-change-transform leading-none"
          >
            FULL-STACK ARCHITECTURE &nbsp;&nbsp; REACT NATIVE &nbsp;&nbsp; NEXT.JS &nbsp;&nbsp; SUPABASE &nbsp;&nbsp;
          </div>
          <div
            ref={tickerBottomRef}
            className="whitespace-nowrap font-black uppercase text-[13vw] tracking-tighter will-change-transform leading-none"
          >
            7-YR VIDEO EDITOR &nbsp;&nbsp; MUMBAI &nbsp;&nbsp; VIT B.TECH ECS &nbsp;&nbsp; 2019 — 2028 &nbsp;&nbsp;
          </div>
        </div>

        {/* Top Minimalist HUD Bar */}
        <div className="relative z-30 w-full px-5 sm:px-8 md:px-14 pt-6 pb-4 flex items-center justify-between border-b border-white/[0.08] backdrop-blur-md bg-[#070709]/80">
          <span className="text-[11px] font-mono font-semibold tracking-widest uppercase text-neutral-400">
            {activePhase}
          </span>

          <div className="hidden md:flex items-center gap-3">
            <div className="w-28 sm:w-40 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div ref={hudProgressRef} className="h-full bg-white w-0" />
            </div>
          </div>
        </div>

        {/* Horizontal Spatial Canvas (Desktop) / Stacked Chapters (Mobile) */}
        <div className="relative z-20 flex-1 w-full md:overflow-hidden flex items-center py-10 md:py-0">
          <div
            ref={stageRef}
            className="flex flex-col md:flex-row md:items-center w-full md:w-max h-full will-change-transform gap-14 md:gap-0"
          >
            {/* INTRO PANEL */}
            <div className="flex-shrink-0 w-full md:w-[82vw] px-5 sm:px-8 md:px-16 lg:px-24 flex flex-col justify-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-[10px] font-mono font-semibold tracking-widest uppercase text-neutral-300 mb-5">
                  <span>FOUNDATION &amp; JOURNEY</span>
                </div>
                <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-[0.88] mb-6">
                  WHERE
                  <br />
                  I&apos;VE BEEN
                </h2>
                <p className="text-sm sm:text-base md:text-xl text-neutral-300 leading-relaxed max-w-xl font-normal">
                  Building full-stack platforms, offline-first mobile apps, and hardware systems alongside seven years of visual editing craft.
                </p>
              </div>
            </div>

            {/* EXPERIENCE CHAPTER PANELS */}
            {CHAPTERS.map((chapter) => (
              <div
                key={chapter.id}
                className="relative flex-shrink-0 w-full md:w-[92vw] px-5 sm:px-8 md:px-16 lg:px-24 flex flex-col justify-center"
              >
                {/* Oversized Background Date */}
                <div className="hidden md:block absolute -top-8 right-12 md:right-28 text-[10vw] font-black uppercase text-white/[0.04] tracking-tighter select-none pointer-events-none">
                  {chapter.date}
                </div>

                <div className="relative z-10 max-w-4xl">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-semibold tracking-widest uppercase text-neutral-400">
                      {chapter.date}
                    </span>
                    <span className="h-[1px] w-8 sm:w-12 bg-white/20" />
                    <span className="text-xs font-bold tracking-widest uppercase text-white">
                      {chapter.org}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92] mb-5 whitespace-pre-line">
                    {chapter.role}
                  </h3>

                  <p className="text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
                    {chapter.summary}
                  </p>

                  {/* 3-Column Hairline Milestone Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-white/10 max-w-3xl">
                    {chapter.milestones.map((m) => (
                      <div key={m.label}>
                        <div className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                          {m.label}
                        </div>
                        <div className="text-xs sm:text-sm text-neutral-200 font-medium leading-snug">
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Interactive Chapter Jump Bar (Desktop) */}
        <div className="hidden md:flex relative z-30 w-full px-6 md:px-14 py-4 items-center justify-between border-t border-white/[0.08] backdrop-blur-md bg-[#070709]/80">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {CHAPTERS.map((ch, idx) => {
              const isCurrent = activeChapterIdx === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToProgress(ch.targetProgress)}
                  className={`text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded-md border transition-all cursor-pointer ${
                    isCurrent
                      ? 'text-white bg-white/15 border-white/35'
                      : 'text-neutral-500 border-white/5 hover:text-white hover:border-white/20'
                  }`}
                >
                  {ch.id.toUpperCase()}
                </button>
              );
            })}
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            SCROLL OR CLICK CHAPTER
          </span>
        </div>
      </div>
    </section>
  );
};

export default Experience;
