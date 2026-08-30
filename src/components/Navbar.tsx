import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { AGENCY_INFO, GOOGLE_FORM_URL } from '../data/portfolioData';
import { ElevenLabLogo } from './brand/ElevenLabLogo';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Brand & 3D Logo', href: '#brand-identity', badge: 'NEW' },
    { label: 'About', href: '#about' },
    { label: 'Team', href: '#team' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#portfolio' },
    { label: 'Showcase', href: '#showcase' },
    { label: 'Offer ₹5K', href: '#offer', badge: 'PROMO' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#080808]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40'
            : 'py-4.5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official ElevenLab Studio Logo */}
          <a
            href="#hero"
            onClick={(e) => handleScrollTo(e, '#hero')}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="ElevenLab Studio Home"
          >
            <ElevenLabLogo
              variant="primary"
              theme="dark"
              size="sm"
              showTagline={false}
              className="group-hover:opacity-90 transition-opacity"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#111111]/90 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#F5F5F5] bg-white/10 font-semibold'
                      : 'text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {link.badge && (
                    <span className="ml-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#4D9FFF] text-[#080808]">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${AGENCY_INFO.phone}`}
              className="px-3 py-2 rounded-lg text-xs font-medium text-[#A0A0A0] hover:text-[#F5F5F5] border border-white/10 hover:border-white/20 bg-[#141414] transition-colors flex items-center gap-1.5 font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-[#4D9FFF]" />
              <span>{AGENCY_INFO.phone}</span>
            </a>
            <a
              id="navbar-cta-btn"
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-bold text-[#080808] bg-[#4D9FFF] hover:bg-[#68aeff] transition-colors flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
            >
              <span>Let&apos;s Work</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#F5F5F5] bg-[#141414] border border-white/10 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="fixed inset-0 z-40 bg-[#080808]/98 backdrop-blur-xl lg:hidden pt-24 px-6 pb-10 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200"
        >
          <div className="space-y-1">
            <div className="pb-3 mb-2 border-b border-white/10">
              <span className="text-xs uppercase tracking-widest text-[#A0A0A0] font-mono">
                Menu
              </span>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="flex items-center justify-between py-3 px-3 rounded-lg text-sm font-medium text-[#F5F5F5] hover:bg-white/5 transition-colors"
              >
                <span>{link.label}</span>
                {link.badge ? (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#4D9FFF] text-[#080808]">
                    {link.badge}
                  </span>
                ) : (
                  <ArrowUpRight className="w-4 h-4 text-[#A0A0A0]" />
                )}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <a
              href={AGENCY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-[#141414] border border-white/10 text-[#F5F5F5] text-xs font-semibold flex items-center justify-center gap-2 font-mono"
            >
              <MessageSquare className="w-4 h-4 text-[#4D9FFF]" />
              <span>WhatsApp: +91 9081777443</span>
            </a>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] text-xs font-bold flex items-center justify-center gap-2 uppercase tracking-wider transition-colors"
            >
              <span>Let&apos;s Work (Google Form)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};
