import { useState } from 'react';

interface SkillsProps {
  onInquire: (service: string) => void;
}

const CAPABILITIES = [
  {
    id: 0,
    title: 'FRONTEND & MOBILE ENGINEERING',
    serviceName: 'Frontend & Mobile App Development',
    description:
      'Production-grade web apps and offline-first React Native mobile applications with clean design systems, crisp typography, and responsive layouts across all screen sizes.',
    deliverables: 'REACT 19, NEXT.JS, REACT NATIVE, TYPESCRIPT, TAILWIND CSS, FRAMER MOTION',
  },
  {
    id: 1,
    title: 'BACKEND, SECURITY & DATABASES',
    serviceName: 'Full-Stack Architecture & Supabase',
    description:
      'Hardened backends with PostgreSQL Row Level Security, tamper-evident audit logs, dual Firebase + SQLite sync engines, FastAPI/Flask services, and Razorpay checkout flows.',
    deliverables: 'PYTHON, FASTAPI, FLASK, SUPABASE, POSTGRESQL, SQLITE, RAZORPAY, REST APIS',
  },
  {
    id: 2,
    title: 'AI VISION & EMBEDDED SYSTEMS',
    serviceName: 'AI Vision & IoT Prototyping',
    description:
      'Applying Gemini Vision OCR to digitize handwritten records into Excel registers, alongside standalone Raspberry Pi kiosk displays and ATmega328P / Arduino hardware builds.',
    deliverables: 'GEMINI VISION API, OPENPYXL, RASPBERRY PI KIOSK, ARDUINO, EMBEDDED SYSTEMS',
  },
  {
    id: 3,
    title: 'VIDEO EDITING & UI/UX DIRECTION',
    serviceName: 'UI/UX Design & Motion Direction',
    description:
      'Seven years of video and content editing discipline brought directly to digital interfaces—intentional pacing, tight copy, Figma systems, and purposeful motion.',
    deliverables: '7 YRS VIDEO EDITING, FIGMA SYSTEMS, UI/UX DESIGN, PERFORMANCE TUNING',
  },
];

const Skills = ({ onInquire }: SkillsProps) => {
  const [activeId, setActiveId] = useState<number | null>(2);

  return (
    <section
      className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 py-16 md:py-20"
      data-purpose="services-section"
    >
      {/* Centered Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-neutral-900 mb-4">
          CAPABILITIES &amp; STACK
        </h2>
        <p className="text-xs uppercase font-medium leading-relaxed tracking-wider text-neutral-500">
          BUILDING END-TO-END DIGITAL PRODUCTS ACROSS FULL-STACK WEB, MOBILE APPS, AI VISION, AND EMBEDDED HARDWARE.
        </p>
      </div>

      {/* Echo Pill Accordion Rows */}
      <div className="max-w-4xl mx-auto flex flex-col space-y-3.5">
        {CAPABILITIES.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId((prev) => (prev === item.id ? null : item.id));
                }
              }}
              className={`accordion-item w-full flex flex-col px-5 sm:px-6 py-4 rounded-3xl transition-all cursor-pointer ${
                isActive
                  ? 'active bg-black text-white shadow-xl scale-[1.01]'
                  : 'border border-neutral-300 bg-white text-neutral-800 hover:border-black'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-medium shrink-0 ${
                    isActive
                      ? 'border-neutral-700 text-neutral-300'
                      : 'border-neutral-300 text-neutral-700'
                  }`}
                >
                  {item.id + 1}
                </span>

                <span
                  className={`text-xs md:text-sm font-bold tracking-widest uppercase text-center ${
                    isActive ? 'text-white' : 'text-neutral-800'
                  }`}
                >
                  {item.title}
                </span>

                <div
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform shrink-0 ${
                    isActive
                      ? 'border-neutral-700 rotate-90'
                      : 'border-neutral-300 rotate-0'
                  }`}
                >
                  <svg
                    className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-neutral-700'}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="accordion-content">
                <p
                  className={`text-xs sm:text-sm leading-relaxed max-w-2xl mb-4 ${
                    isActive ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  {item.description}
                </p>
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t pt-3 ${
                    isActive ? 'border-neutral-800' : 'border-neutral-200'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] font-mono text-neutral-400">
                    STACK: {item.deliverables}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInquire(item.serviceName);
                    }}
                    className={`text-xs font-bold underline self-start sm:self-auto cursor-pointer ${
                      isActive ? 'text-white hover:text-neutral-300' : 'text-black hover:text-neutral-600'
                    }`}
                  >
                    INQUIRE ↗
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
