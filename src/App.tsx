import React, { useState, useEffect } from 'react';
import { MainExperienceCanvas } from './components/3d/MainExperienceCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIdentitySuite } from './components/brand/BrandIdentitySuite';
import { AboutTransition } from './components/AboutTransition';
import { WhyElevenLab } from './components/WhyElevenLab';
import { TeamSection } from './components/TeamSection';
import { ServicesGalaxy } from './components/ServicesGalaxy';
import { ThreeDWebsiteSection } from './components/ThreeDWebsiteSection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { WebsiteShowcase } from './components/WebsiteShowcase';
import { VideoEditingSection } from './components/VideoEditingSection';
import { SeoSection } from './components/SeoSection';
import { SpecialOffer } from './components/SpecialOffer';
import { Pricing } from './components/Pricing';
import { ProcessTimeline } from './components/ProcessTimeline';
import { FaqAccordion } from './components/FaqAccordion';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [focusedServiceIndex, setFocusedServiceIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const sectionIds = [
      'hero',
      'brand-identity',
      'about',
      'why-us',
      'team',
      'services',
      'threed-websites',
      'portfolio',
      'showcase',
      'video',
      'seo',
      'offer',
      'pricing',
      'process',
      'faq',
      'contact',
    ];

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress = totalScroll > 0 ? currentScroll / totalScroll : 0;
      setScrollProgress(progress);

      // Find current active section
      const scrollPosition = currentScroll + window.innerHeight * 0.35;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F5F5] selection:bg-[#4D9FFF]/30 selection:text-[#F5F5F5] overflow-x-hidden font-sans">
      {/* Interactive 3D WebGL World Canvas */}
      <MainExperienceCanvas
        activeSection={activeSection}
        focusedServiceIndex={focusedServiceIndex}
        onServiceSelect={(idx) => setFocusedServiceIndex(idx)}
        scrollProgress={scrollProgress}
      />

      {/* Floating Glass Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* 1. Hero 3D World */}
        <Hero
          focusedServiceIndex={focusedServiceIndex}
          onSelectService={(idx) => setFocusedServiceIndex(idx)}
        />

        {/* 2. Official Brand Identity & 3D Logo Suite */}
        <BrandIdentitySuite />

        {/* 3. About — 3D Transition & Core Philosophy */}
        <AboutTransition />

        {/* 4. Why ElevenLab */}
        <WhyElevenLab />

        {/* 5. Leadership & Founders Team */}
        <TeamSection />

        {/* 6. Main Services — 3D Galaxy */}
        <ServicesGalaxy
          focusedIndex={focusedServiceIndex}
          onFocusChange={(idx) => setFocusedServiceIndex(idx)}
        />

        {/* 7. 3D Interactive Website Experience */}
        <ThreeDWebsiteSection />

        {/* 8. Real Portfolio Showcase */}
        <PortfolioShowcase />

        {/* 9. Cinematic Website Dual Device Showcase */}
        <WebsiteShowcase />

        {/* 10. Video Editing Section */}
        <VideoEditingSection />

        {/* 11. SEO Visual Metaphor & Discoverability */}
        <SeoSection />

        {/* 12. Special Launch Offer ₹5,000 */}
        <SpecialOffer />

        {/* 13. Transparent Pricing */}
        <Pricing />

        {/* 14. 6-Step Workflow Process */}
        <ProcessTimeline />

        {/* 15. FAQ Glass Accordion */}
        <FaqAccordion />

        {/* 16. Contact & Two-Path Lead Gen */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
