import React from 'react';
import { Mail, Phone, ArrowUp } from 'lucide-react';
import { AGENCY_INFO } from '../data/portfolioData';
import { ElevenLabLogo } from './brand/ElevenLabLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Brand & 3D Logo', href: '#brand-identity' },
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Website Development',
    '3D Web Development',
    'SEO',
    'Social Media Design',
    'Video Editing',
    'AI Solutions',
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-footer" className="relative bg-[#080808] border-t border-white/10 pt-20 pb-12 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-5 space-y-4">
            <ElevenLabLogo variant="primary" theme="dark" size="md" showTagline={true} />

            <div className="text-xs font-mono uppercase tracking-widest text-[#4D9FFF] pt-2">
              {AGENCY_INFO.tagline}
            </div>

            <p className="text-xs sm:text-sm text-[#A0A0A0] max-w-sm leading-relaxed">
              ElevenLab Studio — Building modern digital experiences for businesses that want to stand out.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="px-3 py-1.5 rounded-md bg-[#141414] border border-white/10 hover:border-white/20 text-[#A0A0A0] hover:text-[#F5F5F5] text-xs flex items-center gap-1.5 transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-[#4D9FFF]" />
                <span>Call Us</span>
              </a>
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="px-3 py-1.5 rounded-md bg-[#141414] border border-white/10 hover:border-white/20 text-[#A0A0A0] hover:text-[#F5F5F5] text-xs flex items-center gap-1.5 transition-colors font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-[#4D9FFF]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          {/* Col 2: Nav */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#A0A0A0]">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-xs text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#A0A0A0]">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((srv) => (
                <li key={srv}>
                  <a
                    href="#services"
                    onClick={(e) => handleLinkClick(e, '#services')}
                    className="text-xs text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors"
                  >
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#A0A0A0]">
              Direct Line
            </h4>
            <div className="space-y-2 text-xs text-[#A0A0A0]">
              <div>
                <span className="text-[10px] font-mono text-[#A0A0A0] block">WhatsApp & Phone</span>
                <a href={`tel:${AGENCY_INFO.phone}`} className="font-mono text-[#F5F5F5] hover:text-[#4D9FFF]">
                  {AGENCY_INFO.phoneFormatted}
                </a>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#A0A0A0] block">Email</span>
                <a href={`mailto:${AGENCY_INFO.email}`} className="font-mono text-[#F5F5F5] hover:text-[#4D9FFF] break-all">
                  {AGENCY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A0A0A0]">
          <div>
            © 2026 ElevenLab Studio. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#141414] hover:bg-[#1f1f1f] text-[#A0A0A0] hover:text-[#F5F5F5] border border-white/10 transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#4D9FFF]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
