import React from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

export const AboutTransition: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Text */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-6">
            <Layers className="w-3.5 h-3.5 text-[#4D9FFF]" />
            <span>The Studio</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-6 font-display">
            More Than Just A Website Studio.
          </h2>

          <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed mb-6 font-normal">
            ElevenLab Studio combines technology, creativity and digital thinking to help businesses build a stronger online presence. We bridge the gap between engineering precision and refined aesthetic direction.
          </p>

          <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed mb-8">
            Whether developing interactive 3D web experiences, crafting responsive business platforms, optimizing for Google search, producing short-form video, or designing visual systems — every deliverable is built to perform.
          </p>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] border border-white/10 text-[#F5F5F5] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowRight className="w-4 h-4 text-[#4D9FFF]" />
          </a>
        </div>

        {/* Right Stats & Highlights in clean cards */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="p-6 rounded-xl bg-[#141414] border border-white/10">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] font-display mb-1">
              ₹5,000
            </div>
            <div className="text-xs font-mono text-[#4D9FFF] uppercase tracking-wider mb-2">
              Accessible Entry Point
            </div>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              Professional website design and development with 1 year free domain or 6 months SEO support.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#141414] border border-white/10">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] font-display mb-1">
              3D & Interactive
            </div>
            <div className="text-xs font-mono text-[#4D9FFF] uppercase tracking-wider mb-2">
              Spatial Technology
            </div>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              Immersive WebGL & Three.js spatial interactions that elevate brand distinction.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#141414] border border-white/10">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] font-display mb-1">
              Full Spectrum
            </div>
            <div className="text-xs font-mono text-[#4D9FFF] uppercase tracking-wider mb-2">
              End-to-End Partnership
            </div>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              Complete creative coverage: Web Development, 3D Web, SEO, Social Design, Video Editing, AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
