import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_PLANS, AGENCY_INFO, GOOGLE_FORM_URL } from '../data/portfolioData';

export const Pricing: React.FC = () => {
  const handleAction = (action: string, planName: string) => {
    if (action === 'form') {
      window.open(GOOGLE_FORM_URL, '_blank');
      return;
    }
    const text = encodeURIComponent(
      `Hi ElevenLab Studio! I am interested in the ${planName} plan. Please share more details.`
    );
    window.open(`https://wa.me/${AGENCY_INFO.phoneClean}?text=${text}`, '_blank');
  };

  return (
    <section id="pricing" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Investment</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          TRANSPARENT PRICING
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          Predictable investment tiers crafted around your specific digital requirements.
        </p>
      </div>

      {/* 3 Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => {
          return (
            <div
              key={plan.name}
              id={`pricing-plan-${plan.name.toLowerCase()}`}
              className={`relative rounded-xl p-8 flex flex-col justify-between transition-colors ${
                plan.popular
                  ? 'bg-[#161616] border-2 border-[#4D9FFF]'
                  : 'bg-[#141414] border border-white/10 hover:border-white/20'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-6 px-3 py-0.5 rounded bg-[#4D9FFF] text-[#080808] text-[10px] font-bold font-mono uppercase tracking-wider">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#F5F5F5] tracking-tight font-display">
                    {plan.name}
                  </h3>
                  <span className="text-xs font-mono text-[#A0A0A0]">
                    Studio Tier
                  </span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] font-display">
                    {plan.price}
                  </div>
                  <div className="text-xs font-mono text-[#A0A0A0] mt-1">
                    {plan.priceSub}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs text-[#A0A0A0]">
                      <Check className="w-3.5 h-3.5 text-[#4D9FFF] shrink-0 mt-0.5" />
                      <span className="text-[#F5F5F5]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action button */}
              <div>
                <button
                  type="button"
                  onClick={() => handleAction(plan.ctaAction, plan.name)}
                  className={`w-full py-3 px-6 rounded-lg font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? 'bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808]'
                      : 'bg-[#1a1a1a] hover:bg-[#222222] text-[#F5F5F5] border border-white/10'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Note */}
      <div className="mt-8 text-xs font-mono text-[#A0A0A0]">
        *Note: Final pricing depends on project requirements and scope complexity.
      </div>
    </section>
  );
};
