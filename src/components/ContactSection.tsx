import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, ExternalLink, Copy, Check, ArrowRight } from 'lucide-react';
import { AGENCY_INFO, GOOGLE_FORM_URL } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(AGENCY_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Inquiry & Contact</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          LET&apos;S WORK TOGETHER.
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          Submit your project requirements through our official intake form or reach out directly.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Google Form Inquiry Card */}
        <div className="lg:col-span-7 flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-[#141414] border border-white/10">
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="px-3 py-1 rounded-md bg-[#1f1f1f] text-[#4D9FFF] text-xs font-mono font-bold uppercase tracking-wider">
                Primary Intake
              </span>
              <span className="text-xs font-mono text-[#A0A0A0]">
                Response &lt; 24 Hours
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] font-display mb-3">
              Official Project Inquiry
            </h3>

            <p className="text-[#A0A0A0] text-sm leading-relaxed mb-8">
              Submit your project scope, objectives, preferred timeline and budget through our comprehensive intake form for a structured proposal and accurate quote.
            </p>

            <div className="space-y-3 mb-8 text-xs text-[#A0A0A0]">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#111111] border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                <span>Clear scope definition and structured deliverables breakdown</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#111111] border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                <span>Direct review by our design & development leads</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-[#111111] border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                <span>Includes initial digital presence consultation</span>
              </div>
            </div>
          </div>

          <div>
            <a
              id="contact-google-form-btn"
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-8 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Open Project Inquiry Form</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <div className="text-center mt-3 text-[11px] font-mono text-[#A0A0A0]">
              Opens secure Google Form in a new tab
            </div>
          </div>
        </div>

        {/* Right: Direct Contact Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-[#141414] border border-white/10">
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="px-3 py-1 rounded-md bg-[#1f1f1f] text-[#A0A0A0] text-xs font-mono font-bold uppercase tracking-wider">
                Direct Channels
              </span>
              <span className="text-xs font-mono text-[#4D9FFF] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                Online
              </span>
            </div>

            <h3 className="text-2xl font-bold text-[#F5F5F5] font-display mb-3">
              Direct Contact
            </h3>

            <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
              For quick questions, consultations, or direct communication, reach out via WhatsApp, email or phone.
            </p>

            <div className="space-y-3 mb-6">
              {/* WhatsApp */}
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#111111] border border-white/10 hover:border-white/20 flex items-center gap-4 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-[#4D9FFF] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono text-[#A0A0A0] uppercase">WhatsApp Message</div>
                  <div className="text-sm font-bold text-[#F5F5F5] font-mono">{AGENCY_INFO.phoneFormatted}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#A0A0A0]" />
              </a>

              {/* Email */}
              <div className="p-4 rounded-xl bg-[#111111] border border-white/10 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${AGENCY_INFO.email}`}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-[#4D9FFF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-[#A0A0A0] uppercase">Official Email</div>
                    <div className="text-xs sm:text-sm font-bold text-[#F5F5F5] truncate font-mono">{AGENCY_INFO.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-[#1a1a1a] text-[#A0A0A0] hover:text-[#F5F5F5] border border-white/10 shrink-0 cursor-pointer transition-colors"
                  title="Copy Email"
                >
                  {copied ? <Check className="w-4 h-4 text-[#4D9FFF]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="p-4 rounded-xl bg-[#111111] border border-white/10 hover:border-white/20 flex items-center gap-4 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] text-[#4D9FFF] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] font-mono text-[#A0A0A0] uppercase">Direct Phone</div>
                  <div className="text-sm font-bold text-[#F5F5F5] font-mono">{AGENCY_INFO.phoneFormatted}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#A0A0A0]" />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs font-mono text-[#A0A0A0]">
            Studio Hours: Mon - Sat • 10:00 AM - 8:00 PM IST
          </div>
        </div>
      </div>
    </section>
  );
};
