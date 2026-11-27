import { lazy, Suspense, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Download, Film } from 'lucide-react';
import profileWebp from '../assets/profile.webp';
import profileSmWebp from '../assets/profile-sm.webp';
import { useTheme } from '../context/ThemeContext';
import { FEATURED_PROJECTS_COUNT, LIVE_DEPLOYMENTS_COUNT } from '../data/projects';
import { SITE_CONFIG } from '../config/site';
import { scrollToSection } from '../utils/scroll';
import { TiltCard } from './common/TiltCard';

// Lazy-load Three.js Hyperspeed background to split heavy 3D vendor bundle
const Hyperspeed = lazy(() => import('./Hyperspeed'));

const Hero = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const sectionRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);

  const featuredFormatted = String(FEATURED_PROJECTS_COUNT).padStart(2, '0');
  const deploymentsFormatted = String(LIVE_DEPLOYMENTS_COUNT).padStart(2, '0');

  // Scroll-linked 3D cinema camera fold-away
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const foldRotateX = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const foldScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  // Layered mouse parallax for 3D depth on desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 22, mass: 0.5 };

  const pX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const pY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

  const titleX = useTransform(pX, (v) => v * 0.45);
  const titleY = useTransform(pY, (v) => v * 0.45);
  const portraitX = useTransform(pX, (v) => v * -0.65);
  const portraitY = useTransform(pY, (v) => v * -0.65);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!heroStageRef.current) return;
    const rect = heroStageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className={`relative pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14 px-3 sm:px-6 lg:px-8 transition-colors duration-500 scroll-mt-24 [perspective:1600px] ${
        isLight ? 'bg-[#f6f5f2]' : 'bg-[#050505]'
      }`}
    >
      {/* Unified Theme-Consistent Architectural Cinema Stage */}
      <motion.div
        ref={heroStageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX: foldRotateX,
          scale: foldScale,
          transformOrigin: 'bottom center',
          transformStyle: 'preserve-3d',
        }}
        className={`w-full max-w-7xl mx-auto rounded-2xl sm:rounded-3xl border relative overflow-hidden shadow-2xl transition-colors duration-500 will-change-transform ${
          isLight
            ? 'bg-white text-zinc-950 border-zinc-200/90 shadow-zinc-300/40'
            : 'bg-[#0c0c0e] text-white border-zinc-800/90 shadow-black'
        }`}
      >
        {/* Ambient Hyperspeed Warp Background */}
        <div
          className={`absolute inset-0 pointer-events-none z-0 overflow-hidden ${
            isLight ? 'opacity-[0.07]' : 'opacity-25'
          }`}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Hyperspeed />
          </Suspense>
        </div>

        {/* Subtle Directional Vignette for Text Legibility */}
        <div
          className={`absolute inset-0 pointer-events-none z-[1] ${
            isLight
              ? 'bg-gradient-to-br from-white/90 via-white/75 to-zinc-100/80'
              : 'bg-gradient-to-br from-[#0c0c0e]/90 via-[#0c0c0e]/75 to-black/85'
          }`}
          aria-hidden="true"
        />

        {/* Top Director's Slate Header Bar */}
        <div
          className={`relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-7 lg:px-10 py-3.5 border-b font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] ${
            isLight ? 'border-zinc-200 text-zinc-600' : 'border-zinc-800/80 text-zinc-400'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-500">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              REC
            </span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>SCENE 00 // OVERVIEW</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>24FPS</span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>19.0760° N, 72.8777° E</span>
          </div>
        </div>

        {/* Main 12-Column First-Fold Stage: Headline + Pitch Left, Portrait + Metrics Right */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center p-4 sm:p-8 lg:p-12 lg:min-h-[min(calc(100svh-10.5rem),720px)] [transform-style:preserve-3d]">
          {/* Left Column: Kinetic Typography, Value Prop & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5 sm:space-y-6 [transform-style:preserve-3d]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-[clamp(9px,2.4vw,11px)] uppercase tracking-[0.2em] font-semibold ${
                isLight
                  ? 'bg-zinc-100 border-zinc-300 text-zinc-800'
                  : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'
              }`}
            >
              <Film size={12} className="text-amber-500" />
              <span>{SITE_CONFIG.role} · 7-YR VIDEO EDITOR</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ x: titleX, y: titleY, transform: 'translateZ(26px)' }}
              className="w-full will-change-transform"
            >
              <h1
                className={`font-display font-extrabold text-[clamp(2rem,6.6vw,5.25rem)] tracking-[-0.02em] uppercase leading-[0.96] break-words ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                ABDUR
                <br />
                RAHMAN
              </h1>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className={`font-display font-bold text-[clamp(0.95rem,3vw,1.35rem)] uppercase tracking-wide leading-snug ${
                isLight ? 'text-zinc-800' : 'text-zinc-200'
              }`}
            >
              SHIPPING FULL-STACK PRODUCTS, MOBILE APPS &amp; CINEMATIC INTERFACES.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className={`text-[clamp(0.85rem,2.8vw,1rem)] leading-relaxed max-w-xl ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              Mumbai-based B.Tech ECS engineer at VIT. Recently shipped{' '}
              <strong className={isLight ? 'text-zinc-950' : 'text-white'}>NexaLink</strong> (SIH
              alumni platform),{' '}
              <strong className={isLight ? 'text-zinc-950' : 'text-white'}>The Graveyard</strong>{' '}
              (side-project marketplace),{' '}
              <strong className={isLight ? 'text-zinc-950' : 'text-white'}>V Notice</strong>{' '}
              (Raspberry Pi kiosks), and{' '}
              <strong className={isLight ? 'text-zinc-950' : 'text-white'}>AttendAI</strong>{' '}
              (Gemini Vision OCR).
            </motion.p>

            {/* Primary CTAs (2-col secondary row on mobile to keep portrait higher) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] font-bold text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer shadow-lg active:scale-95 ${
                  isLight
                    ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                    : 'bg-white text-black hover:bg-zinc-200'
                }`}
              >
                <span>EXPLORE REEL</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Resume (PDF)"
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[44px] sm:min-h-[46px] border font-bold text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer active:scale-95 ${
                  isLight
                    ? 'border-zinc-300 text-zinc-950 hover:bg-zinc-950 hover:text-white'
                    : 'border-zinc-700 text-white hover:bg-white hover:text-black'
                }`}
              >
                <Download size={14} />
                <span>RESUME</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[44px] sm:min-h-[46px] border font-bold text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer active:scale-95 ${
                  isLight
                    ? 'border-zinc-300 text-zinc-950 hover:bg-zinc-100'
                    : 'border-zinc-800 text-zinc-300 hover:border-zinc-600 hover:text-white'
                }`}
              >
                <span>CONTACT</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Portrait & Key Metrics Inside First Fold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: portraitX, y: portraitY }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-4 w-full"
          >
            <TiltCard
              maxTilt={9}
              className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div
                className={`relative w-full aspect-[4/5] rounded-2xl overflow-hidden border group [transform-style:preserve-3d] ${
                  isLight ? 'bg-zinc-100 border-zinc-300' : 'bg-zinc-900 border-zinc-800'
                }`}
              >
                <picture className="w-full h-full block">
                  <source
                    type="image/webp"
                    srcSet={`${profileSmWebp} 384w, ${profileWebp} 768w`}
                    sizes="(max-width: 640px) 300px, 384px"
                  />
                  <img
                    src={profileWebp}
                    alt="Abdur Rahman - Full-Stack & Mobile Developer"
                    width={384}
                    height={480}
                    loading="eager"
                    className="w-full h-full object-cover object-top grayscale contrast-115 group-hover:grayscale-0 group-hover:contrast-105 group-hover:scale-[1.03] transition-all duration-700"
                  />
                </picture>

                {/* Viewfinder Corner Framing Overlay */}
                <div
                  style={{ transform: 'translateZ(24px)' }}
                  className="absolute inset-3 pointer-events-none flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start text-[9px] font-mono tracking-widest uppercase text-white/90">
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/15">
                      VIT &apos;28
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/15 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      AVAILABLE
                    </span>
                  </div>

                  <div className="flex justify-between items-end text-[9px] font-mono tracking-widest uppercase text-white/90">
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/15">
                      MUMBAI, IN
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-white/15">
                      ANRIX.ME
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Compact Telemetry Metrics Strip */}
            <div
              className={`w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] grid grid-cols-3 divide-x rounded-2xl border overflow-hidden ${
                isLight
                  ? 'bg-zinc-50 border-zinc-200 divide-zinc-200'
                  : 'bg-black/60 border-zinc-800 divide-zinc-800'
              }`}
            >
              <div className="p-3 text-center">
                <p
                  className={`font-display font-extrabold text-[clamp(1.25rem,4vw,1.75rem)] leading-none ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {featuredFormatted}
                </p>
                <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 mt-1">
                  FEATURED
                </p>
              </div>
              <div className="p-3 text-center">
                <p
                  className={`font-display font-extrabold text-[clamp(1.25rem,4vw,1.75rem)] leading-none ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  {deploymentsFormatted}+
                </p>
                <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 mt-1">
                  LIVE APPS
                </p>
              </div>
              <div className="p-3 text-center">
                <p
                  className={`font-display font-extrabold text-[clamp(1.25rem,4vw,1.75rem)] leading-none ${
                    isLight ? 'text-zinc-950' : 'text-white'
                  }`}
                >
                  07
                </p>
                <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 mt-1">
                  YRS EDITING
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
