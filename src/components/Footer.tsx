import { GraduationCap, ArrowUp, Star } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-primary text-white flex flex-col items-center gap-8 border-t border-primary-container z-10 relative">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between items-center gap-8">
        
        {/* Brand identity */}
        <div className="flex flex-col items-center lg:items-start gap-4 text-center lg:text-left">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-secondary-container/10 rounded-lg">
              <GraduationCap className="w-6 h-6 text-secondary-fixed" />
            </div>
            <span className="font-sans font-extrabold text-xl sm:text-2xl text-white">
              Hanuun Quran Academy
            </span>
          </div>
          <p className="font-sans font-medium text-xs sm:text-sm text-surface-variant max-w-md leading-relaxed">
            © 2024 Hanuun Quran Academy. All rights reserved. | Xuquuqda way dhowrantahay.
          </p>
          <div className="flex items-center gap-1.5 justify-center lg:justify-start">
            <span className="text-[10px] font-mono uppercase bg-secondary-fixed/15 text-secondary-fixed px-2.5 py-0.5 rounded">
              Standard curriculum • MoE Verified
            </span>
          </div>
        </div>

        {/* Links list & Scroll-to-top */}
        <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
          <div className="flex gap-6 sm:gap-8 text-center sm:text-left">
            <a href="#about" className="font-sans font-bold text-xs sm:text-sm text-surface-variant hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#about" className="font-sans font-bold text-xs sm:text-sm text-surface-variant hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#contact" className="font-sans font-bold text-xs sm:text-sm text-surface-variant hover:text-white transition-colors">
              Support / Taageerada
            </a>
          </div>

          {/* Back to top clicker */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-secondary-container/10 text-secondary-fixed rounded-full hover:bg-secondary-container/20 active:scale-90 transition-all cursor-pointer"
            title="Go to Top / Kor u noqo"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4.5 h-4.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
