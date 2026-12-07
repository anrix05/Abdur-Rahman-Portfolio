import profileWebp from '../assets/profile.webp';
import profileSmWebp from '../assets/profile-sm.webp';
import { scrollToSection } from '../utils/scroll';

const Hero = () => {
  return (
    <main
      className="relative max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 pt-6 md:pt-12 pb-16 md:pb-20 overflow-hidden"
      data-purpose="hero-section"
    >
      {/* Big Centered Metallic Editorial Title */}
      <div className="text-center w-full mb-4 md:mb-10 relative z-0 select-none">
        <h1 className="text-[11vw] sm:text-[9.5vw] md:text-[7.5rem] lg:text-[9.2rem] font-extrabold uppercase leading-[0.86] tracking-tight">
          <span className="block text-[#121212]">EXPLORE MY</span>
          <span className="block metallic-title">PORTFOLIO</span>
        </h1>
      </div>

      {/* Symmetrical 12-Col Grid with Overlapping Centered Portrait */}
      <div className="relative grid grid-cols-1 md:grid-cols-12 items-center mt-2 md:-mt-6">
        {/* Left Column: Developer Meta & Circular Arrow CTA */}
        <div className="md:col-span-3 flex flex-col items-start pl-1 md:pl-6 order-2 md:order-1 pt-6 md:pt-0">
          <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-neutral-800 mb-1">
            DEVELOPER EST.2024
          </span>
          <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 mb-5">
            MUMBAI · VIT &apos;28
          </span>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about', 0);
            }}
            aria-label="Scroll to About Section"
            className="circle-btn w-14 h-14 md:w-16 md:h-16 border-neutral-300"
          >
            <svg
              className="w-5 h-5 text-neutral-800 transform rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Center Column: High-Contrast Monochrome Portrait with Gradient Mask */}
        <div className="md:col-span-6 flex justify-center order-1 md:order-2 relative z-10 -mt-8 sm:-mt-16 md:-mt-32 lg:-mt-36 mix-blend-multiply">
          <div className="relative w-[270px] h-[340px] sm:w-[320px] sm:h-[400px] md:w-[440px] md:h-[540px] flex items-end justify-center hero-portrait-mask">
            <picture className="w-full h-full flex items-end justify-center">
              <source
                type="image/webp"
                srcSet={`${profileSmWebp} 384w, ${profileWebp} 768w`}
                sizes="(max-width: 640px) 270px, 440px"
              />
              <img
                src={profileWebp}
                alt="Abdur Rahman — Full-Stack & Mobile Developer"
                width={440}
                height={540}
                loading="eager"
                className="w-full h-full object-contain object-bottom grayscale contrast-125 pointer-events-none select-none transition-transform duration-700 hover:scale-[1.02]"
              />
            </picture>
          </div>
        </div>

        {/* Right Column: Pitch Quote & Core Disciplines */}
        <div className="md:col-span-3 flex flex-col items-start md:items-end text-left md:text-right order-3 pt-6 md:pt-0 pr-1 md:pr-6 space-y-6 md:space-y-10">
          <p className="text-[11px] md:text-xs uppercase font-medium leading-relaxed tracking-wider text-neutral-700 max-w-[240px]">
            I BUILD MOBILE APPS, FULL-STACK PLATFORMS &amp; AI SYSTEMS THAT STAND OUT.
          </p>

          <div className="flex flex-col md:items-end space-y-2.5 text-[11px] md:text-xs font-semibold tracking-widest text-neutral-600 uppercase">
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('skills', 12);
              }}
              className="hover:text-black hover:translate-x-1 md:hover:-translate-x-1 transition-all inline-flex items-center gap-1.5"
            >
              <span>FULL-STACK WEB</span>
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('skills', 12);
              }}
              className="hover:text-black hover:translate-x-1 md:hover:-translate-x-1 transition-all inline-flex items-center gap-1.5"
            >
              <span>REACT NATIVE</span>
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects', 12);
              }}
              className="hover:text-black hover:translate-x-1 md:hover:-translate-x-1 transition-all inline-flex items-center gap-1.5 font-bold text-black"
            >
              <span>SELECTED WORKS</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
