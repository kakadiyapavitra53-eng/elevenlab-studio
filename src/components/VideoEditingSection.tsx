import React, { useState } from 'react';
import { Play, ArrowRight, Scissors, Volume2, Video, Clapperboard } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

export const VideoEditingSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const categories = [
    {
      title: 'Reels / Shorts',
      tagline: 'High-Retention Short Form',
      desc: 'Paced with snappy cuts, dynamic captions, and sound design engineered for Instagram Reels and YouTube Shorts.',
    },
    {
      title: 'Promotional Videos',
      tagline: 'Campaign & Offer Creatives',
      desc: 'High-converting promo videos, seasonal offer campaigns, and service launch announcements.',
    },
    {
      title: 'Product Videos',
      tagline: 'Feature & Catalog Highlights',
      desc: 'Sleek product zooms, feature callouts, and aesthetic showcases for e-commerce and retail brands.',
    },
    {
      title: 'Brand Videos',
      tagline: 'Authority & Storytelling',
      desc: 'Cinematic brand story visualizers, founder introductions, and executive interview edits.',
    },
    {
      title: 'Social Media Content',
      tagline: 'Consistent Feed Content',
      desc: 'Turnkey monthly video editing workflows to keep your brand active and top-of-mind across channels.',
    }
  ];

  return (
    <section id="video" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <Clapperboard className="w-3.5 h-3.5 text-[#4D9FFF]" />
          <span>Video Studio</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          TURN ATTENTION INTO ENGAGEMENT.
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          From reels to promotional videos, we edit content designed to capture attention.
        </p>
      </div>

      {/* Main Studio Card */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-10">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((c, idx) => (
            <button
              key={c.title}
              type="button"
              onClick={() => setActiveCategory(idx)}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                activeCategory === idx
                  ? 'bg-[#4D9FFF] text-[#080808]'
                  : 'bg-[#111111] border border-white/10 text-[#A0A0A0] hover:text-[#F5F5F5] hover:border-white/20'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-mono text-[#4D9FFF] uppercase tracking-wider block mb-2">
                Category 0{activeCategory + 1}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] font-display mb-3">
                {categories[activeCategory].tagline}
              </h3>
              <p className="text-[#A0A0A0] text-sm sm:text-base leading-relaxed">
                {categories[activeCategory].desc}
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <Scissors className="w-4 h-4 text-[#4D9FFF]" />
                <span>Jump Cuts & Precise Pacing</span>
              </div>
              <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-[#4D9FFF]" />
                <span>Sound Design & Audio Mix</span>
              </div>
              <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <Video className="w-4 h-4 text-[#4D9FFF]" />
                <span>Animated Captions & Hooks</span>
              </div>
              <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <Clapperboard className="w-4 h-4 text-[#4D9FFF]" />
                <span>Color Grading & 4K Export</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs transition-colors uppercase tracking-wider"
              >
                <span>Get a Video Edited</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-56 sm:w-64 bg-[#0a0a0a] border border-white/15 rounded-[28px] p-3 shadow-xl">
              {/* Notch */}
              <div className="w-16 h-2.5 rounded-full bg-[#161616] mx-auto mb-2" />

              {/* Video Screen */}
              <div className="h-80 rounded-[20px] bg-[#111111] border border-white/10 p-4 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="px-2 py-0.5 rounded bg-[#181818] text-[9px] font-mono text-[#4D9FFF] border border-white/10">
                    ELEVENLAB REEL
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#4D9FFF]" />
                </div>

                <div className="my-auto text-center">
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-11 h-11 rounded-full bg-[#4D9FFF] text-[#080808] flex items-center justify-center mx-auto hover:bg-[#68aeff] transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </button>
                  <div className="mt-3 font-semibold text-[#F5F5F5] text-xs">
                    {categories[activeCategory].title}
                  </div>
                </div>

                {/* Timeline and Wave */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[8px] font-mono text-[#A0A0A0]">
                    <span>00:12</span>
                    <span className="text-[#4D9FFF]">RETENTION: 92%</span>
                    <span>00:45</span>
                  </div>
                  <div className="flex items-end gap-1 h-5 px-1 bg-[#181818] rounded border border-white/10">
                    {[40, 70, 90, 60, 100, 80, 50, 90, 100, 75, 45, 85, 95, 60, 80, 100, 70, 50].map(
                      (val, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-[#4D9FFF] rounded-t"
                          style={{
                            height: `${val}%`,
                            opacity: isPlaying ? 0.9 : 0.3,
                          }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
