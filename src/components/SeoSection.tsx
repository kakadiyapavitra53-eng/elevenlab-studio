import React, { useState } from 'react';
import { Search, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

export const SeoSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('best business website & clinic near me');

  const seoNodes = [
    { label: 'On-Page Architecture', status: 'Optimized', metric: '100% Score' },
    { label: 'Google Search Console', status: 'Indexed', metric: '< 24 Hours' },
    { label: 'Local Search & Schema', status: 'Verified', metric: 'Top 3 Ranking' },
    { label: 'Core Web Vitals', status: 'Passed', metric: 'Green Tier' },
  ];

  return (
    <section id="seo" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1c1c] border border-white/10 text-[#A0A0A0] text-xs font-mono uppercase tracking-widest">
              <TrendingUp className="w-3.5 h-3.5 text-[#4D9FFF]" />
              <span>Search Engine Visibility</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight leading-tight font-display">
              Get Found Online.
            </h2>

            <p className="text-[#A0A0A0] text-base sm:text-lg leading-relaxed">
              Improve your website structure and visibility so customers can find your business more
              easily on Google and search engines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                <span>On-Page SEO Optimization</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                <span>Keyword & Meta Tag Tuning</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                <span>Google Indexing & Sitemaps</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111111] border border-white/10 text-xs text-[#F5F5F5] flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                <span>Page Speed & Performance</span>
              </div>
            </div>

            <div className="pt-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>Improve My SEO</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Search Diagnostic Panel */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-5 rounded-xl bg-[#0c0c0c] border border-white/10 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-[#141414] border border-white/10 rounded-lg">
                <Search className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-0 text-xs text-[#F5F5F5] focus:outline-none w-full font-mono"
                />
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1c1c1c] border border-white/10 text-[#4D9FFF] shrink-0">
                  Google Search
                </span>
              </div>

              {/* Result Preview */}
              <div className="p-4 rounded-lg bg-[#141414] border border-white/10 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-[#4D9FFF] bg-[#1a1a1a] px-2 py-0.5 rounded border border-white/10">
                    #1 RANKED
                  </span>
                  <span className="text-xs text-[#A0A0A0] font-mono">https://yourbusiness.com</span>
                </div>
                <h4 className="text-sm font-bold text-[#F5F5F5]">
                  Your Business — Official Website & Booking
                </h4>
                <p className="text-xs text-[#A0A0A0]">
                  Premier local services with instant booking, transparent pricing, and 5-star customer experience.
                </p>
              </div>

              {/* Diagnostic Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                {seoNodes.map((node) => (
                  <div
                    key={node.label}
                    className="p-3 rounded-lg bg-[#141414] border border-white/10 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[11px] font-medium text-[#F5F5F5]">{node.label}</div>
                      <div className="text-[9px] font-mono text-[#4D9FFF]">{node.status}</div>
                    </div>
                    <span className="text-[10px] font-mono text-[#A0A0A0]">
                      {node.metric}
                    </span>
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
