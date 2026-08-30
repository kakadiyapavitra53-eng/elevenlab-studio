import React, { useState } from 'react';
import { Gift, Check, ArrowRight, AlertCircle, Zap } from 'lucide-react';
import { AGENCY_INFO, GOOGLE_FORM_URL } from '../data/portfolioData';

export const SpecialOffer: React.FC = () => {
  const [selectedBonus, setSelectedBonus] = useState<'domain' | 'seo'>('domain');

  const handleClaim = () => {
    const bonusText =
      selectedBonus === 'domain' ? '1 Year Free Domain' : '6 Months Free SEO';
    const message = encodeURIComponent(
      `Hi ElevenLab Studio! I would like to inquire about the ₹5,000 Website Special Offer with ${bonusText}. Please guide me on getting started.`
    );
    window.open(`https://wa.me/${AGENCY_INFO.phoneClean}?text=${message}`, '_blank');
  };

  return (
    <section id="offer" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto z-10">
      {/* Clean Studio Proposal Card */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-8 sm:p-14 text-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1c1c] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-6">
          <Gift className="w-3.5 h-3.5 text-[#4D9FFF]" />
          <span>STUDIO PROPOSAL</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight uppercase mb-2 font-display">
          GET YOUR BUSINESS ONLINE
        </h2>

        {/* Price Display */}
        <div className="my-6 flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1 text-5xl sm:text-7xl font-extrabold text-[#F5F5F5] font-display">
            <span>₹5,000</span>
            <span className="text-2xl text-[#4D9FFF]">*</span>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#4D9FFF] mt-2 font-semibold">
            WEBSITE STARTING PRICE
          </span>
        </div>

        {/* Supporting Text */}
        <p className="text-sm sm:text-base text-[#A0A0A0] max-w-xl mx-auto leading-relaxed mb-8">
          Start building a professional online presence without a huge upfront cost.
        </p>

        {/* Bonus Selector Switch */}
        <div className="max-w-md mx-auto mb-8 p-1 rounded-xl bg-[#0e0e0e] border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedBonus('domain')}
            className={`p-3 rounded-lg text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              selectedBonus === 'domain'
                ? 'bg-[#4D9FFF] text-[#080808]'
                : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>1 Year Free Domain</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedBonus('seo')}
            className={`p-3 rounded-lg text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 cursor-pointer ${
              selectedBonus === 'seo'
                ? 'bg-[#4D9FFF] text-[#080808]'
                : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>6 Months Free SEO</span>
          </button>
        </div>

        {/* Included Features */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-10 text-left">
          <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-[11px] text-[#A0A0A0] flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
            <span>Clean responsive UI</span>
          </div>
          <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-[11px] text-[#A0A0A0] flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
            <span>Fast load performance</span>
          </div>
          <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-[11px] text-[#A0A0A0] flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
            <span>Basic SEO metadata</span>
          </div>
          <div className="p-3 rounded-lg bg-[#111111] border border-white/10 text-[11px] text-[#A0A0A0] flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
            <span>WhatsApp & Call CTA</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="claim-offer-btn"
            type="button"
            onClick={handleClaim}
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Claim via WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-lg bg-[#1a1a1a] hover:bg-[#222222] border border-white/10 text-[#F5F5F5] font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Submit via Google Form</span>
          </a>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-[11px] font-mono text-[#A0A0A0]">
          <AlertCircle className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0" />
          <span>
            *Terms & conditions apply. Starting price for single landing page website. Custom scope quoted separately.
          </span>
        </div>
      </div>
    </section>
  );
};
