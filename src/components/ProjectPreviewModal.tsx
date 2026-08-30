import React, { useState } from 'react';
import { X, ExternalLink, Smartphone, Tablet, Monitor, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectPreviewModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({ project, onClose }) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [iframeError, setIframeError] = useState(false);

  const getFrameWidth = () => {
    switch (deviceMode) {
      case 'mobile':
        return 'max-w-[390px] h-[640px]';
      case 'tablet':
        return 'max-w-[768px] h-[680px]';
      case 'desktop':
      default:
        return 'w-full h-[620px]';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-5xl bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Top bar */}
        <div className="px-6 py-4 bg-[#141414] border-b border-white/10 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#1a1a1a] text-[#4D9FFF] border border-white/10 flex items-center justify-center font-bold text-xs font-mono">
              11
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#F5F5F5]">{project.name}</h3>
              <p className="text-[11px] font-mono text-[#A0A0A0]">{project.category}</p>
            </div>
          </div>

          {/* Viewport controls */}
          <div className="flex items-center gap-1 bg-[#0c0c0c] border border-white/10 rounded-lg p-1">
            <button
              type="button"
              onClick={() => setDeviceMode('desktop')}
              className={`p-1.5 rounded text-xs transition-colors ${
                deviceMode === 'desktop' ? 'bg-[#4D9FFF] text-[#080808] font-bold' : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode('tablet')}
              className={`p-1.5 rounded text-xs transition-colors ${
                deviceMode === 'tablet' ? 'bg-[#4D9FFF] text-[#080808] font-bold' : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
              title="Tablet View"
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode('mobile')}
              className={`p-1.5 rounded text-xs transition-colors ${
                deviceMode === 'mobile' ? 'bg-[#4D9FFF] text-[#080808] font-bold' : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#222222] text-[#A0A0A0] hover:text-[#F5F5F5] border border-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="flex-1 p-6 bg-[#080808] overflow-y-auto flex items-center justify-center">
          <div className={`transition-all duration-300 w-full flex flex-col items-center justify-center ${getFrameWidth()}`}>
            {!iframeError ? (
              <div className="w-full h-full bg-[#111111] border border-white/10 rounded-xl overflow-hidden relative">
                <iframe
                  src={project.url}
                  title={project.name}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  onError={() => setIframeError(true)}
                />
              </div>
            ) : (
              <div className="w-full bg-[#141414] border border-white/10 rounded-2xl p-8 text-center max-w-lg">
                <div className="w-12 h-12 rounded-xl bg-[#1c1c1c] text-[#4D9FFF] border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#F5F5F5] mb-2">{project.name}</h4>
                <p className="text-xs text-[#A0A0A0] mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2 text-left mb-6">
                  {project.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-xs text-[#A0A0A0] bg-[#111111] p-2.5 rounded-lg border border-white/5">
                      <CheckCircle2 className="w-4 h-4 text-[#4D9FFF] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#4D9FFF] text-[#080808] font-bold text-xs"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
