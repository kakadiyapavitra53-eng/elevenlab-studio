import React from 'react';
import { ArrowRight, Shield, Zap, Globe, BarChart3 } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

export const WebsiteShowcase: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlights = [
    {
      icon: Shield,
      title: 'Brand Authority & Trust',
      desc: 'A dedicated business website establishes immediate credibility with high-value clients.',
    },
    {
      icon: Zap,
      title: '24/7 Lead Capture Engine',
      desc: 'Collect customer inquiries, booking requests, and WhatsApp calls automatically.',
    },
    {
      icon: Globe,
      title: 'Independent Digital Asset',
      desc: 'Never rely solely on social algorithms. Own your customer journey on your own custom domain.',
    },
    {
      icon: BarChart3,
      title: 'Google SEO & Discovery',
      desc: 'Rank on search engines when potential customers search for your local services.',
    },
  ];

  return (
    <section id="showcase" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1c1c] border border-white/10 text-[#A0A0A0] text-xs font-mono uppercase tracking-widest">
              <span>Digital Elevation</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight font-display">
              Your Business Deserves More Than Just An Instagram Page.
            </h2>

            <p className="text-[#A0A0A0] text-base sm:text-lg leading-relaxed">
              Give your customers a professional place to discover your business, understand your
              services and take action.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#111111] border border-white/10 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center gap-2 text-[#4D9FFF]">
                      <Icon className="w-4 h-4" />
                      <h4 className="font-bold text-xs text-[#F5F5F5]">{item.title}</h4>
                    </div>
                    <p className="text-[11px] text-[#A0A0A0] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer uppercase transition-colors"
              >
                <span>Build My Website</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => handleScrollTo('#offer')}
                className="px-6 py-3.5 rounded-lg bg-[#1a1a1a] hover:bg-[#222222] border border-white/10 text-[#F5F5F5] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Check ₹5,000 Offer</span>
              </button>
            </div>
          </div>

          {/* Right Dual Device Studio Layout */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full max-w-lg bg-[#0c0c0c] border border-white/15 rounded-xl p-3 shadow-xl">
              {/* Screen Top */}
              <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-white/10 text-[10px] font-mono text-[#A0A0A0]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                </div>
                <div className="px-2 py-0.5 rounded bg-[#161616] border border-white/10 text-[9px] text-[#4D9FFF]">
                  https://yourbusiness.com
                </div>
                <span className="text-[#4D9FFF] font-bold">100/100 SPEED</span>
              </div>

              {/* Screen UI */}
              <div className="h-52 sm:h-60 rounded-lg bg-[#141414] p-4 flex flex-col justify-between border border-white/5">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-16 rounded bg-white/20" />
                  <div className="flex gap-2">
                    <div className="h-2.5 w-8 rounded bg-white/10" />
                    <div className="h-2.5 w-8 rounded bg-white/10" />
                    <div className="h-2.5 w-12 rounded bg-[#4D9FFF]" />
                  </div>
                </div>

                <div className="space-y-2 max-w-xs">
                  <div className="h-5 w-3/4 rounded bg-white/80" />
                  <div className="h-2.5 w-full rounded bg-white/10" />
                  <div className="h-2.5 w-2/3 rounded bg-white/10" />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 rounded bg-[#111111] border border-white/10 text-[9px] text-[#A0A0A0]">
                    <span className="text-[#4D9FFF] font-bold block">✓ Fast SEO</span>
                    Rank #1
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-white/10 text-[9px] text-[#A0A0A0]">
                    <span className="text-[#4D9FFF] font-bold block">✓ WhatsApp</span>
                    Instant chat
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-white/10 text-[9px] text-[#A0A0A0]">
                    <span className="text-[#4D9FFF] font-bold block">✓ Secure</span>
                    SSL included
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
