import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

interface HeroProps {
  focusedServiceIndex: number | null;
  onSelectService: (index: number | null) => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Subtle Category Pill */}
        <div
          id="hero-label"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
          <span>DIGITAL • CREATIVE • 3D STUDIO</span>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-headline"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#F5F5F5] leading-[1.08] max-w-4xl mb-6 font-display"
        >
          WE BUILD DIGITAL EXPERIENCES THAT MAKE BUSINESSES{' '}
          <span className="text-[#4D9FFF]">STAND OUT.</span>
        </h1>

        {/* Supporting Text */}
        <p
          id="hero-supporting-text"
          className="text-base sm:text-lg md:text-xl text-[#A0A0A0] max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
        >
          ElevenLab Studio helps businesses build a stronger digital presence through modern
          websites, 3D experiences, SEO, creative design, video editing and AI solutions.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center mb-6">
          <a
            id="hero-start-project-btn"
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-lg font-bold text-xs sm:text-sm tracking-wider text-[#080808] bg-[#4D9FFF] hover:bg-[#68aeff] transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase"
          >
            <span>START YOUR PROJECT</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            id="hero-explore-work-btn"
            type="button"
            onClick={() => handleScrollTo('#portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-lg font-medium text-xs sm:text-sm tracking-wider text-[#F5F5F5] hover:text-white bg-[#141414] hover:bg-[#1c1c1c] border border-white/10 hover:border-white/20 transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase"
          >
            <span>EXPLORE WORK</span>
            <ChevronDown className="w-4 h-4 text-[#A0A0A0]" />
          </button>
        </div>

        {/* Explore Brand Identity & 3D Studio Quick Link */}
        <button
          type="button"
          onClick={() => handleScrollTo('#brand-identity')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111]/80 hover:bg-[#181818] border border-white/10 hover:border-[#4D9FFF]/40 text-xs font-mono text-[#A0A0A0] hover:text-[#F5F5F5] transition-all cursor-pointer mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#4D9FFF]" />
          <span>Inspect New Brand Identity &amp; 3D Logo Studio</span>
          <ArrowRight className="w-3 h-3 text-[#4D9FFF]" />
        </button>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#A0A0A0] text-[10px] font-mono tracking-widest uppercase pointer-events-none opacity-60">
        <span>Scroll to Explore</span>
        <div className="w-4 h-7 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-1.5 rounded-full bg-[#4D9FFF]" />
        </div>
      </div>
    </section>
  );
};
