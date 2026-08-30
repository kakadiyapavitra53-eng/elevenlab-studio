import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { GOOGLE_FORM_URL } from '../data/portfolioData';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  focus: string[];
  bio: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'pavitra',
    name: 'PAVITRA',
    role: 'Founder',
    initials: 'P',
    focus: ['Creative Direction', 'Business Strategy', 'Studio Vision'],
    bio: 'Guiding creative direction, brand narrative, and studio vision for high-impact digital products.',
  },
  {
    id: 'manthan',
    name: 'MANTHAN',
    role: 'Founder',
    initials: 'M',
    focus: ['Technology', 'Development', 'Digital Products', 'Technical Execution'],
    bio: 'Leading technical engineering, 3D WebGL architecture, and performant web execution.',
  },
  {
    id: 'harsh',
    name: 'HARSH',
    role: 'Co-Founder',
    initials: 'H',
    focus: ['Growth', 'Client Relationships', 'Business Development'],
    bio: 'Driving client success, business growth, strategic partnerships, and project onboarding.',
  },
];

export const TeamSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="team" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#4D9FFF]" />
          <span>Leadership & Direction</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          MEET THE PEOPLE BEHIND ELEVENLAB
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          The people shaping ElevenLab Studio&apos;s creative, technical and business direction.
        </p>
      </div>

      {/* 3 Minimal 3D Identity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TEAM_MEMBERS.map((member) => {
          const isHovered = hoveredId === member.id;
          return (
            <div
              key={member.id}
              id={`team-card-${member.id}`}
              onMouseEnter={() => setHoveredId(member.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                isHovered
                  ? 'bg-[#161616] border border-[#4D9FFF]/50 -translate-y-1.5 shadow-xl shadow-black/60'
                  : 'bg-[#141414] border border-white/10 hover:border-white/20'
              }`}
            >
              <div>
                {/* 3D Minimal Monogram / Identity Badge */}
                <div className="flex items-center justify-between mb-8">
                  <div
                    className={`w-16 h-16 rounded-xl border flex items-center justify-center font-display font-extrabold text-2xl transition-all duration-300 ${
                      isHovered
                        ? 'bg-[#1f1f1f] text-[#4D9FFF] border-[#4D9FFF] rotate-3 scale-105 shadow-lg shadow-[#4D9FFF]/10'
                        : 'bg-[#111111] text-[#F5F5F5] border-white/10'
                    }`}
                  >
                    <span className="font-mono">{member.initials}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#1c1c1c] border border-white/10 text-[10px] font-mono uppercase tracking-widest text-[#A0A0A0]">
                    {member.role}
                  </span>
                </div>

                {/* Name and Role */}
                <h3 className="text-2xl font-bold text-[#F5F5F5] mb-1 font-display tracking-tight">
                  {member.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-widest text-[#4D9FFF] mb-4 font-semibold">
                  {member.role}
                </p>

                <p className="text-xs text-[#A0A0A0] leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Focus Areas */}
                <div className="space-y-2 pt-4 border-t border-white/10 mb-6">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A0A0A0] block">
                    Core Disciplines
                  </span>
                  {member.focus.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#F5F5F5]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Tag */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#A0A0A0]">
                <span>ElevenLab Studio</span>
                <span className="text-[#4D9FFF]">Active</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Collaboration Callout */}
      <div className="mt-12 p-6 rounded-xl bg-[#111111] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h4 className="text-sm font-bold text-[#F5F5F5] mb-1 font-display">
            Direct Founder Involvement On Every Project
          </h4>
          <p className="text-xs text-[#A0A0A0]">
            Work directly with our founders from initial strategy and design to production deployment.
          </p>
        </div>
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <span>Start Project Intake</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
