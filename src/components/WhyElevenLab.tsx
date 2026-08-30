import React from 'react';
import { Layout, Smartphone, Target, Lightbulb, PiggyBank, Infinity } from 'lucide-react';

export const WhyElevenLab: React.FC = () => {
  const cards = [
    {
      id: 'modern-design',
      title: 'Modern Design',
      subtitle: 'Professional digital experiences.',
      desc: 'Clean visual language, refined typography, and purposeful layouts tailored to establish instant credibility with your visitors.',
      icon: Layout,
      number: '01'
    },
    {
      id: 'mobile-first',
      title: 'Mobile First',
      subtitle: 'Built for phones, tablets and desktops.',
      desc: 'Responsive engineering guaranteeing swift performance and natural touch interactions across every modern screen size.',
      icon: Smartphone,
      number: '02'
    },
    {
      id: 'business-focused',
      title: 'Business Focused',
      subtitle: 'Design with a clear purpose.',
      desc: 'Strategic user journeys, clear value propositions, and prominent calls to action designed to convert visitors into inquiries.',
      icon: Target,
      number: '03'
    },
    {
      id: 'creative-thinking',
      title: 'Creative Thinking',
      subtitle: 'Technology combined with creativity.',
      desc: 'We combine solid technical engineering with thoughtful design direction and memorable 3D interactions.',
      icon: Lightbulb,
      number: '04'
    },
    {
      id: 'affordable',
      title: 'Affordable',
      subtitle: 'Professional solutions for growing businesses.',
      desc: 'Studio-grade digital solutions starting from ₹5,000 to help ambitious businesses establish a premium online presence.',
      icon: PiggyBank,
      number: '05'
    },
    {
      id: 'one-digital-partner',
      title: 'One Digital Partner',
      subtitle: 'Websites, SEO, design, video and AI.',
      desc: 'A unified studio handling your entire digital presence from development and 3D to search discoverability and video content.',
      icon: Infinity,
      number: '06'
    }
  ];

  return (
    <section id="why-us" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Advantage</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          WHY ELEVENLAB?
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          A focused creative studio engineered to deliver high-craft digital solutions without complexity.
        </p>
      </div>

      {/* 6 Minimal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              id={`why-card-${card.id}`}
              className="bg-[#141414] border border-white/10 hover:border-white/20 rounded-xl p-8 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#4D9FFF]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#A0A0A0]">
                    {card.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F5F5] mb-2 font-display">
                  {card.title}
                </h3>
                <p className="text-[#4D9FFF] text-xs font-mono mb-3">
                  {card.subtitle}
                </p>
                <p className="text-[#A0A0A0] text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-[#A0A0A0] font-mono">
                <span>ElevenLab Standard</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
