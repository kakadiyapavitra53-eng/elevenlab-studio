import React from 'react';
import { MessageSquare } from 'lucide-react';
import { AGENCY_INFO } from '../data/portfolioData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        id="floating-whatsapp-btn"
        href={AGENCY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ElevenLab Studio on WhatsApp"
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#141414] hover:bg-[#1c1c1c] border border-white/15 hover:border-[#4D9FFF] text-[#F5F5F5] text-xs font-semibold shadow-lg shadow-black/60 transition-colors cursor-pointer font-mono"
      >
        <span className="w-2 h-2 rounded-full bg-[#4D9FFF]" />
        <MessageSquare className="w-4 h-4 text-[#4D9FFF]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
