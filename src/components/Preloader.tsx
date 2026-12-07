import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const shouldSkipPreloader = () => {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const Preloader = ({ onComplete }: PreloaderProps) => {
  const skip = shouldSkipPreloader();
  const [isFinished, setIsFinished] = useState(skip);

  useEffect(() => {
    if (skip) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIsFinished(true);
      onComplete();
    }, 1150);

    return () => clearTimeout(timer);
  }, [onComplete, skip]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#050505] text-white flex items-center justify-center select-none pointer-events-auto overflow-hidden"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]">
            {/* Glowing Organic Wobbly Ring */}
            <motion.svg
              viewBox="0 0 240 240"
              className="absolute inset-0 w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              style={{
                filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.65))',
              }}
            >
              <motion.path
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.15, opacity: 0.4 }}
                animate={{
                  pathLength: 1,
                  opacity: 1,
                  d: [
                    'M120,26 C145,24 166,38 184,54 C202,70 214,94 212,120 C210,146 198,170 180,188 C162,206 142,216 116,214 C90,212 66,200 48,182 C30,164 24,142 26,116 C28,90 42,66 60,48 C78,30 95,28 120,26 Z',
                    'M120,22 C148,28 172,34 190,56 C208,78 216,98 210,124 C204,150 194,174 174,190 C154,206 138,218 112,212 C86,206 62,196 46,176 C30,156 22,134 28,108 C34,82 46,60 66,44 C86,28 92,16 120,22 Z',
                    'M120,26 C145,24 166,38 184,54 C202,70 214,94 212,120 C210,146 198,170 180,188 C162,206 142,216 116,214 C90,212 66,200 48,182 C30,164 24,142 26,116 C28,90 42,66 60,48 C78,30 95,28 120,26 Z',
                  ],
                }}
                transition={{
                  pathLength: { duration: 0.75, ease: 'easeOut' },
                  opacity: { duration: 0.4 },
                  d: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                }}
              />
            </motion.svg>

            {/* Centered Glowing Wordmark */}
            <motion.p
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 font-extrabold text-lg sm:text-2xl tracking-[0.22em] uppercase text-white text-center px-6 leading-snug"
              style={{
                textShadow: '0 0 22px rgba(255, 255, 255, 0.75), 0 0 6px rgba(255, 255, 255, 0.45)',
              }}
            >
              ABDUR
              <br />
              RAHMAN
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
