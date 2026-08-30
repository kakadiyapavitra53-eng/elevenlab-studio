import React, { useState } from 'react';
import { Eye, ArrowUpRight, Filter, Globe } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ProjectPreviewModal } from './ProjectPreviewModal';

export const PortfolioShowcase: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'business' | 'healthcare' | 'ecommerce' | 'websites'>('all');
  const [selectedPreviewProject, setSelectedPreviewProject] = useState<ProjectItem | null>(null);

  const filters = [
    { key: 'all', label: 'ALL' },
    { key: 'business', label: 'BUSINESS' },
    { key: 'healthcare', label: 'HEALTHCARE' },
    { key: 'ecommerce', label: 'E-COMMERCE' },
    { key: 'websites', label: 'WEBSITES' },
  ] as const;

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => {
        if (activeFilter === 'websites') return true;
        return p.filterTag === activeFilter;
      });

  return (
    <section id="portfolio" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <span>Portfolio</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          SELECTED WORK
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] font-normal">
          Real website demos engineered and designed by ElevenLab Studio.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 flex-wrap mb-12">
        <div className="inline-flex items-center gap-1.5 p-1 bg-[#141414] border border-white/10 rounded-lg">
          <Filter className="w-3.5 h-3.5 text-[#A0A0A0] ml-2 mr-1 hidden sm:inline-block" />
          {filters.map((f) => {
            const isSelected = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-bold font-mono tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#4D9FFF] text-[#080808]'
                    : 'text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/5'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Minimal Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            className="bg-[#141414] border border-white/10 hover:border-white/20 rounded-xl overflow-hidden transition-colors flex flex-col justify-between"
          >
            {/* Realistic Browser Header Frame */}
            <div>
              <div className="bg-[#0c0c0c] p-4 border-b border-white/10">
                {/* Browser top-bar */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#161616] border border-white/10 text-[10px] font-mono text-[#A0A0A0] max-w-[170px] truncate">
                    <Globe className="w-3 h-3 text-[#4D9FFF] shrink-0" />
                    <span className="truncate">{new URL(project.url).hostname}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#A0A0A0]">
                    0{index + 1}
                  </span>
                </div>

                {/* Minimalist Preview Box */}
                <div className="h-40 rounded-lg bg-[#181818] border border-white/5 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#222222] text-[#4D9FFF] border border-white/10">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#A0A0A0]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4D9FFF]" />
                      Live Demo
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#F5F5F5] mb-1 font-display">
                      {project.name}
                    </h3>
                    <p className="text-xs text-[#A0A0A0] line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="mb-4 space-y-1.5">
                  {project.features.slice(0, 3).map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs text-[#A0A0A0]">
                      <span className="w-1 h-1 rounded-full bg-[#4D9FFF] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1c1c1c] text-[#A0A0A0] border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-5 pt-0 flex items-center gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedPreviewProject(project)}
                className="p-2.5 rounded-lg bg-[#1a1a1a] hover:bg-[#222222] text-[#F5F5F5] border border-white/10 text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
                title="Preview inside app"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Modal Previewer */}
      {selectedPreviewProject && (
        <ProjectPreviewModal
          project={selectedPreviewProject}
          onClose={() => setSelectedPreviewProject(null)}
        />
      )}
    </section>
  );
};
