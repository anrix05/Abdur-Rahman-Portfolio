import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const shouldSkipPreloader = () => {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return sessionStorage.getItem('portfolio_intro_seen') === '1';
  } catch {
    return false;
  }
};

const Preloader = ({ onComplete }: PreloaderProps) => {
  const skip = shouldSkipPreloader();
  const [progress, setProgress] = useState(skip ? 100 : 0);
  const [isFinished, setIsFinished] = useState(skip);

  useEffect(() => {
    if (skip) {
      onComplete();
      return;
    }

    const isMobileOrSlow =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 ||
        window.matchMedia('(pointer: coarse)').matches ||
        (typeof navigator !== 'undefined' &&
          (navigator.maxTouchPoints > 0 ||
            (Boolean(navigator.hardwareConcurrency) && navigator.hardwareConcurrency <= 4))));

    const stepTime = isMobileOrSlow ? 16 : 22;
    const stepIncMin = isMobileOrSlow ? 16 : 10;
    const stepIncRand = isMobileOrSlow ? 14 : 10;

    const finishIntro = () => {
      try {
        sessionStorage.setItem('portfolio_intro_seen', '1');
      } catch {
        // Ignore storage restrictions
      }
      setIsFinished(true);
      onComplete();
    };

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          finishIntro();
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * stepIncRand) + stepIncMin);
      });
    }, stepTime);

    // Hard cap: snappy < 950ms on desktop, < 700ms on mobile
    const maxSafetyTimer = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      finishIntro();
    }, isMobileOrSlow ? 700 : 950);

    return () => {
      clearInterval(interval);
      clearTimeout(maxSafetyTimer);
    };
  }, [onComplete, skip]);

  const formattedFrames = String(Math.floor((Math.min(progress, 100) / 100) * 24)).padStart(2, '0');

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#050505] text-white flex flex-col justify-between p-5 sm:p-10 md:p-14 select-none pointer-events-auto overflow-hidden"
          aria-hidden="true"
        >
          {/* Top Slate Bar */}
          <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono tracking-[0.22em] text-zinc-500 uppercase">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              REEL // 2026
            </span>
            <span>MUMBAI · 19.07°N</span>
          </div>

          {/* Center Display (uses <p> so Hero keeps the sole semantic <h1>) */}
          <div className="flex flex-col items-center justify-center my-auto w-full px-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-center w-full"
            >
              <p className="font-display font-extrabold text-[clamp(1.6rem,6vw,4.75rem)] tracking-[0.14em] sm:tracking-[0.26em] uppercase text-white leading-none">
                ABDUR RAHMAN
              </p>
              <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-zinc-500 mt-3">
                ENGINEER &amp; VISUAL STORYTELLER
              </p>
            </motion.div>

            {/* Frame-accurate progress bar */}
            <div className="w-48 sm:w-72 h-[1px] bg-zinc-800 relative overflow-hidden mt-7">
              <motion.div
                className="h-full bg-white"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Bottom Timecode Counter */}
          <div className="flex justify-between items-end font-mono">
            <span className="text-[10px] sm:text-xs tracking-[0.2em] text-zinc-600 uppercase">
              24FPS · ANRIX.ME
            </span>
            <span className="text-xl sm:text-3xl font-bold tracking-tighter tabular-nums text-white">
              00:00:{formattedFrames}
              <span className="text-zinc-600 text-sm sm:text-base ml-2">
                ({String(Math.min(progress, 100)).padStart(3, '0')}%)
              </span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
