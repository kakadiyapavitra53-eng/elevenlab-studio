import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/portfolioData';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16 text-center mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>FAQ</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          FREQUENTLY ASKED QUESTIONS
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0]">
          Common questions about working with ElevenLab Studio.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              id={`faq-item-${index}`}
              className={`rounded-xl border transition-colors overflow-hidden ${
                isOpen
                  ? 'bg-[#141414] border-[#4D9FFF]/60'
                  : 'bg-[#111111] border-white/10 hover:border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                aria-expanded={isOpen}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <span className="font-bold text-sm sm:text-base text-[#F5F5F5] font-display">
                  {faq.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform ${
                    isOpen ? 'bg-[#4D9FFF] text-[#080808] rotate-180' : 'bg-[#1a1a1a] text-[#A0A0A0]'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-[#A0A0A0] text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
