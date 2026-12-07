import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onOpenContact: () => void;
  onCopyToast: (msg: string) => void;
}

const Footer = ({ onOpenContact, onCopyToast }: FooterProps) => {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      onCopyToast(`Copied email: ${SITE_CONFIG.email}`);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <footer
      className="w-full bg-[#0D0D0D] text-white pt-16 sm:pt-20 pb-12 mt-8"
      data-purpose="footer-section"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 flex flex-col items-center">
        {/* Metallic Callout Headline */}
        <div className="w-full text-center py-4 md:py-10">
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[13vw] sm:text-[12vw] md:text-[8rem] lg:text-[10rem] font-black uppercase leading-none tracking-tight footer-metallic-title select-none cursor-pointer"
          >
            LET&apos;S TALK
          </button>
        </div>

        {/* Action Button Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6 sm:mt-8 mb-16 sm:mb-20">
          <a
            className="px-6 py-2.5 rounded-full border border-neutral-700 hover:border-neutral-400 text-xs font-medium tracking-wider uppercase transition text-neutral-300 hover:text-white"
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <a
            className="px-6 py-2.5 rounded-full border border-neutral-700 hover:border-neutral-400 text-xs font-medium tracking-wider uppercase transition text-neutral-300 hover:text-white"
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-6 py-2.5 rounded-full border border-neutral-700 hover:border-neutral-400 text-xs font-medium tracking-wider uppercase transition text-neutral-300 hover:text-white cursor-pointer"
          >
            COPY EMAIL
          </button>
          <a
            className="px-6 py-2.5 rounded-full border border-neutral-700 hover:border-neutral-400 text-xs font-medium tracking-wider uppercase transition text-neutral-300 hover:text-white"
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            RESUME PDF
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-7 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-bold tracking-wider uppercase transition transform hover:scale-105 cursor-pointer"
          >
            CONTACT ME
          </button>
        </div>

        {/* Bottom Credits Bar */}
        <div className="w-full pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-widest uppercase text-neutral-500 font-semibold gap-3 text-center">
          <div>&copy; {new Date().getFullYear()} ABDUR RAHMAN. ALL RIGHTS RESERVED.</div>
          <div>MUMBAI, INDIA · ANRIX.ME</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
