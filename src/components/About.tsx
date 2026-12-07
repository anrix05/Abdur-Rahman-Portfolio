import { useEffect, useRef } from 'react';
import aboutStarryCastle from '../assets/about_starry_castle_hq.jpg';
import aboutFloatingLight from '../assets/about_floating_light_hq.png';
import { scrollToSection } from '../utils/scroll';

interface AboutProps {
  onOpenContact: () => void;
}

const ASPECT_RATIO = 16 / 9;

const About = ({ onOpenContact }: AboutProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const mediaContainerRef = useRef<HTMLDivElement>(null);
  const mediaBlurRef = useRef<HTMLImageElement>(null);
  const mediaOverlayRef = useRef<HTMLDivElement>(null);
  const mediaContentRef = useRef<HTMLDivElement>(null);
  const titleFirstRef = useRef<HTMLHeadingElement>(null);
  const titleRestRef = useRef<HTMLHeadingElement>(null);
  const dateTagRef = useRef<HTMLParagraphElement>(null);
  const scrollPromptRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafScheduled = false;
    let dims = { startW: 300, startH: 400, endW: 1100, endH: 618, isMobile: false, totalDist: 800 };

    const measure = () => {
      const isMobile = window.innerWidth < 768;
      const startW = isMobile ? Math.min(270, Math.round(window.innerWidth * 0.78)) : 300;
      const startH = isMobile ? Math.min(350, Math.round(window.innerHeight * 0.46)) : 400;
      const maxWByViewport = window.innerWidth * 0.94;
      const maxWByHeight = window.innerHeight * 0.84 * ASPECT_RATIO;
      const endW = Math.min(maxWByViewport, maxWByHeight);
      const endH = isMobile
        ? Math.min(window.innerHeight * 0.82, Math.max(560, endW / ASPECT_RATIO))
        : Math.max(460, endW / ASPECT_RATIO);
      const totalDist = Math.max(1, section.offsetHeight - window.innerHeight);

      dims = { startW, startH, endW, endH, isMobile, totalDist };

      if (mediaContainerRef.current) {
        mediaContainerRef.current.style.width = `${endW.toFixed(1)}px`;
        mediaContainerRef.current.style.height = `${endH.toFixed(1)}px`;
      }
    };

    const applyFrame = (progress: number) => {
      const { startW, startH, endW, endH, isMobile } = dims;
      const sx = (startW + progress * (endW - startW)) / endW;
      const sy = (startH + progress * (endH - startH)) / endH;
      const textTranslateX = (progress * (isMobile ? 160 : 140)).toFixed(1);

      if (mediaBlurRef.current) {
        if (progress < 0.45) {
          mediaBlurRef.current.style.visibility = 'visible';
          mediaBlurRef.current.style.opacity = Math.max(0, 1 - progress * 2.3).toFixed(3);
        } else {
          mediaBlurRef.current.style.opacity = '0';
          mediaBlurRef.current.style.visibility = 'hidden';
        }
      }

      if (mediaContainerRef.current) {
        mediaContainerRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        const borderOpacity = (0.14 + (1 - progress) * 0.25).toFixed(2);
        mediaContainerRef.current.style.borderColor = `rgba(255, 255, 255, ${borderOpacity})`;
      }

      if (bgImgRef.current) {
        bgImgRef.current.style.opacity = Math.max(0, 1 - progress * 1.3).toFixed(3);
      }

      if (mediaOverlayRef.current) {
        mediaOverlayRef.current.style.opacity = Math.max(0.35, 0.8 - progress * 0.35).toFixed(3);
      }

      const titleOpacity = Math.max(0, 1 - progress * 1.6).toFixed(3);
      if (titleFirstRef.current) {
        titleFirstRef.current.style.transform = `translate3d(-${textTranslateX}vw, 0, 0)`;
        titleFirstRef.current.style.opacity = titleOpacity;
      }
      if (titleRestRef.current) {
        titleRestRef.current.style.transform = `translate3d(${textTranslateX}vw, 0, 0)`;
        titleRestRef.current.style.opacity = titleOpacity;
      }

      const subOpacity = Math.max(0, 1 - progress * 2.8).toFixed(3);
      if (dateTagRef.current) {
        dateTagRef.current.style.transform = `translate3d(-${textTranslateX}vw, 0, 0)`;
        dateTagRef.current.style.opacity = subOpacity;
      }
      if (scrollPromptRef.current) {
        scrollPromptRef.current.style.transform = `translate3d(${textTranslateX}vw, 0, 0)`;
        scrollPromptRef.current.style.opacity = subOpacity;
      }

      if (mediaContentRef.current) {
        if (progress >= 0.82) {
          const contentFade = Math.min(1, (progress - 0.82) / 0.18);
          mediaContentRef.current.style.opacity = contentFade.toFixed(3);
          mediaContentRef.current.style.pointerEvents = contentFade > 0.5 ? 'auto' : 'none';
          mediaContentRef.current.style.transform = `translate3d(0, ${((1 - contentFade) * 12).toFixed(1)}px, 0)`;
        } else {
          mediaContentRef.current.style.opacity = '0';
          mediaContentRef.current.style.pointerEvents = 'none';
          mediaContentRef.current.style.transform = 'translate3d(0, 14px, 0)';
        }
      }
    };

    measure();
    if (prefersReducedMotion) {
      applyFrame(1);
      return;
    }

    const renderFrame = () => {
      rafScheduled = false;
      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const target = scrolled > 0 ? Math.min(Math.max(scrolled / dims.totalDist / 0.88, 0), 1) : 0;
      applyFrame(target);
    };

    const onScroll = () => {
      if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      measure();
      renderFrame();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    renderFrame();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0D0D0D] text-white"
      style={{ minHeight: '200vh' }}
    >
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col items-center justify-start z-10">
        {/* Monochrome Starry Night Castle Ambient Background (fades out on scroll) */}
        <div
          ref={bgImgRef}
          className="absolute inset-0 z-0 h-full w-full pointer-events-none"
          style={{ willChange: 'opacity', transform: 'translateZ(0)' }}
        >
          <img
            src={aboutStarryCastle}
            alt="Monochrome Starry Night Castle Background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* Centered Interactive Expanding Stage */}
        <div className="container mx-auto flex flex-col items-center justify-center relative z-10 w-full h-[100dvh] px-4">
          {/* GPU-Scaled Expanding Media Card featuring Abdur Rahman's Portrait */}
          <div
            ref={mediaContainerRef}
            className="absolute z-0 top-1/2 left-1/2 rounded-2xl overflow-hidden shadow-2xl bg-[#07090E]"
            style={{
              boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9)',
              border: '1px solid rgba(255,255,255,0.35)',
              willChange: 'transform',
              transformOrigin: 'center center',
            }}
          >
            <div className="relative w-full h-full overflow-hidden rounded-xl flex items-center justify-center bg-[#07090E]">
              {/* Crisp Base Artwork (Echo floating in light beam) */}
              <img
                src={aboutFloatingLight}
                alt="Abdur Rahman — Ascendance & Digital Craft"
                className="w-full h-full object-cover rounded-xl"
                style={{ transform: 'scale(1.02) translateZ(0)' }}
              />
              {/* Pre-blurred Layer for smooth GPU-accelerated unblur on scroll */}
              <img
                ref={mediaBlurRef}
                src={aboutFloatingLight}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover rounded-xl pointer-events-none"
                style={{
                  filter: 'blur(18px)',
                  transform: 'scale(1.08) translateZ(0)',
                  opacity: 1,
                  willChange: 'opacity',
                }}
              />
              {/* Perimeter Contrast Overlay: protects top/bottom legibility while keeping the center transparent */}
              <div
                ref={mediaOverlayRef}
                className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85 rounded-xl pointer-events-none"
              />

              {/* Expanded Perimeter Editorial Content */}
              <div
                ref={mediaContentRef}
                className="absolute inset-0 z-20 flex flex-col justify-between p-4 sm:p-7 md:p-9 pointer-events-none opacity-0 select-none overflow-y-auto scroll-hide"
              >
                {/* Top Perimeter */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/15 pb-3">
                  <h3 className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-tight text-white max-w-xl">
                    ABDUR RAHMAN — FOUNDER OF ANRIX STUDIO (ANRIX.TECH)
                  </h3>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400 shrink-0">
                    MUMBAI, INDIA · VIT B.TECH ECS (&apos;28)
                  </span>
                </div>

                {/* Center Unobscured Zone */}
                <div className="flex-1 min-h-[120px] sm:min-h-[160px] md:min-h-[200px]" />

                {/* Bottom Perimeter: Founder Intro + CTAs */}
                <div className="pt-3 border-t border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
                  <div className="max-w-2xl space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-300">
                        FOUNDER &amp; ENGINEER
                      </span>
                      <div className="h-px bg-white/20 w-6 hidden sm:block" />
                      <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">
                        ANRIX STUDIO · FULL-STACK · REACT NATIVE · 7-YR VIDEO EDITOR
                      </span>
                    </div>
                    <p className="text-[10.5px] sm:text-xs font-medium leading-relaxed tracking-wide uppercase text-neutral-200">
                      I&apos;M ABDUR RAHMAN, FOUNDER OF ANRIX STUDIO AND A FULL-STACK &amp; MOBILE DEVELOPER IN MUMBAI. I DESIGN AND SHIP FAST WEBSITES, OFFLINE-FIRST APPS, AND AI VISION SYSTEMS—SHAPED BY SEVEN YEARS OF VIDEO EDITING PACING AND EDITORIAL CRAFT.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 pt-1 md:pt-0">
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="pointer-events-auto px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer"
                    >
                      <span>GET IN TOUCH</span>
                      <svg className="w-3.5 h-3.5 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <a
                      href="https://anrix.tech"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-auto px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-neutral-500 hover:border-white text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all"
                    >
                      ANRIX.TECH ↗
                    </a>
                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('projects', 12);
                      }}
                      className="pointer-events-auto px-4 py-2 sm:px-5 sm:py-2.5 rounded-full border border-neutral-500 hover:border-white text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all"
                    >
                      PROJECTS
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center text-center relative z-10 mt-4 pointer-events-none">
              <p
                ref={dateTagRef}
                className="text-lg md:text-2xl text-neutral-300 font-semibold tracking-wider uppercase drop-shadow"
              >
                FOUNDER OF ANRIX STUDIO
              </p>
              <p
                ref={scrollPromptRef}
                className="text-neutral-400 font-medium text-xs tracking-widest uppercase mt-1 drop-shadow"
              >
                SCROLL TO EXPAND
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center text-center gap-2 sm:gap-4 w-full relative z-10 pointer-events-none flex-col">
            <h2
              ref={titleFirstRef}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight drop-shadow-2xl"
              style={{ willChange: 'transform, opacity' }}
            >
              ABOUT
            </h2>
            <h2
              ref={titleRestRef}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight drop-shadow-2xl"
              style={{ willChange: 'transform, opacity' }}
            >
              ME
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
