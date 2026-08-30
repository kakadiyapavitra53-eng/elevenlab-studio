import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Workflow</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          HOW WE WORK
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          A disciplined 6-stage engineering and design lifecycle from discovery to launch.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <div
              key={step.step}
              id={`process-step-${step.step}`}
              onClick={() => setActiveStep(idx)}
              className={`p-8 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-[#161616] border-[#4D9FFF]'
                  : 'bg-[#141414] border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#4D9FFF]">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-[#1c1c1c] text-[#A0A0A0] border border-white/5">
                    Phase {idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F5F5] mb-2 font-display">
                  {step.title}
                </h3>
                <p className="text-[#A0A0A0] text-xs sm:text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-[#4D9FFF]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{step.highlight}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
