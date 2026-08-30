import React, { useState } from 'react';
import { Globe, Box, Search, Palette, Film, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES, GOOGLE_FORM_URL } from '../data/portfolioData';

interface ServicesGalaxyProps {
  focusedIndex: number | null;
  onFocusChange: (index: number | null) => void;
}

export const ServicesGalaxy: React.FC<ServicesGalaxyProps> = ({ onFocusChange }) => {
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const icons = [Globe, Box, Search, Palette, Film, Cpu];

  const currentService = SERVICES[selectedTab] || SERVICES[0];
  const CurrentIcon = icons[selectedTab] || Globe;

  const handleTabClick = (idx: number) => {
    setSelectedTab(idx);
    onFocusChange(idx);
  };

  return (
    <section id="services" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Capabilities</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          OUR SERVICES
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          Comprehensive digital solutions engineered to elevate brands and drive measurable commercial impact.
        </p>
      </div>

      {/* 6 Clean Service Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {SERVICES.map((service, idx) => {
          const Icon = icons[idx] || Globe;
          const isSelected = selectedTab === idx;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => handleTabClick(idx)}
              className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#141414] border-[#4D9FFF]'
                  : 'bg-[#111111] border-white/10 hover:border-white/20 text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-[#4D9FFF] text-[#080808]' : 'bg-[#1a1a1a] text-[#4D9FFF]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-mono text-[#A0A0A0]">0{idx + 1}</span>
              </div>
              <div>
                <h3 className="font-bold text-xs sm:text-sm text-[#F5F5F5] mb-1 font-display">
                  {service.title}
                </h3>
                <p className="text-[11px] text-[#A0A0A0] line-clamp-1">{service.shortDesc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Service Detailed Card */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Description */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1a1a1a] border border-white/10 text-[#4D9FFF] text-xs font-mono mb-4">
                <CurrentIcon className="w-3.5 h-3.5" />
                <span>Service 0{selectedTab + 1}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] mb-3 font-display">
                {currentService.title}
              </h3>
              <p className="text-[#4D9FFF] font-mono text-xs mb-4">
                {currentService.shortDesc}
              </p>
              <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
                {currentService.fullDesc}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs transition-colors cursor-pointer uppercase tracking-wider"
              >
                <span>Inquire About {currentService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#111111] border border-white/10 text-[#F5F5F5] hover:text-white text-xs font-medium hover:border-white/20 transition-colors"
              >
                <span>View Portfolio Demos</span>
              </a>
            </div>
          </div>

          {/* Right Checklist Breakdown */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#111111] border border-white/10 rounded-xl p-5">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#A0A0A0] mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                Scope Included
              </h4>
              <div className="space-y-2.5">
                {currentService.subServices.map((sub) => (
                  <div
                    key={sub}
                    className="flex items-center gap-2.5 text-xs text-[#F5F5F5] bg-[#161616] px-3 py-2 rounded-lg border border-white/5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-white/10 rounded-xl p-5">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#A0A0A0] mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B7CFF]" />
                Deliverables
              </h4>
              <div className="space-y-2.5">
                {currentService.deliverables.map((del) => (
                  <div
                    key={del}
                    className="flex items-center gap-2.5 text-xs text-[#F5F5F5] bg-[#161616] px-3 py-2 rounded-lg border border-white/5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B7CFF] shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
