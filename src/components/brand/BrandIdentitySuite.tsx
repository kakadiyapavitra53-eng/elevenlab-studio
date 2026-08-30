import React, { useState } from 'react';
import {
  ElevenLabLogo,
  ElevenLabLogoSymbol,
  LogoVariant,
  LogoTheme,
} from './ElevenLabLogo';
import { ThreeDLogoViewer, ThreeDMaterialMode } from './ThreeDLogoViewer';
import {
  Layers,
  Sparkles,
  Download,
  Copy,
  Check,
  Smartphone,
  Laptop,
  CreditCard,
  Instagram,
  Globe,
  Sliders,
  Box,
  Eye,
  ArrowRight,
  ShieldCheck,
  Compass,
} from 'lucide-react';

export const BrandIdentitySuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'system' | '3d-studio' | 'applications' | 'guidelines'>('system');
  const [selectedTheme, setSelectedTheme] = useState<LogoTheme>('dark');
  const [selectedVariant, setSelectedVariant] = useState<LogoVariant>('primary');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [cardFlipped, setCardFlipped] = useState(false);

  // SVG Generation strings for export
  const getSvgCode = (variant: LogoVariant, theme: LogoTheme) => {
    return `<svg width="240" height="64" viewBox="0 0 240 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- ElevenLab Studio Official Vector Identity -->
  <defs>
    <linearGradient id="el-p1" x1="14" y1="14" x2="32" y2="54" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${theme === 'monochrome-white' ? '#FFF' : theme === 'monochrome-black' ? '#000' : '#F5F5F5'}" />
      <stop offset="100%" stop-color="${theme === 'monochrome-white' ? '#CCC' : theme === 'monochrome-black' ? '#222' : '#B8B8B8'}" />
    </linearGradient>
    <linearGradient id="el-p2" x1="36" y1="8" x2="54" y2="48" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${theme === 'monochrome-white' ? '#E0E0E0' : theme === 'monochrome-black' ? '#1A1A1A' : '#D8D8D8'}" />
      <stop offset="100%" stop-color="${theme === 'monochrome-white' ? '#AAA' : theme === 'monochrome-black' ? '#333' : '#909090'}" />
    </linearGradient>
  </defs>
  <!-- Left Monolith "1" -->
  <path d="M14 26L26 14V54L14 54V26Z" fill="url(#el-p1)"/>
  <path d="M14 26L26 14L32 20L20 32L14 26Z" fill="${theme === 'monochrome-white' ? '#FFF' : '#252A36'}"/>
  <path d="M26 14L32 20V48L26 54V14Z" fill="${theme === 'monochrome-white' ? '#DDD' : '#252A36'}"/>
  <!-- Right Monolith "1" with Cobalt Accent Crown -->
  <path d="M36 20L48 8V48L36 48V20Z" fill="url(#el-p2)"/>
  <path d="M36 20L48 8L54 14L42 26L36 20Z" fill="${theme === 'monochrome-white' ? '#FFF' : theme === 'monochrome-black' ? '#000' : '#4D9FFF'}"/>
  <path d="M48 8L54 14V42L48 48V8Z" fill="${theme === 'monochrome-white' ? '#FFF' : theme === 'monochrome-black' ? '#000' : '#4D9FFF'}"/>
  <rect x="24" y="58" width="16" height="2.5" rx="1.25" fill="${theme === 'monochrome-white' ? '#FFF' : theme === 'monochrome-black' ? '#000' : '#4D9FFF'}"/>
  <!-- Wordmark Text -->
  <text x="70" y="38" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="20" fill="${theme === 'monochrome-black' ? '#000' : '#F5F5F5'}" letter-spacing="1">ELEVENLAB</text>
  <text x="196" y="38" font-family="monospace" font-weight="800" font-size="12" fill="${theme === 'monochrome-white' ? '#FFF' : theme === 'monochrome-black' ? '#000' : '#4D9FFF'}" letter-spacing="2">STUDIO</text>
  <text x="70" y="50" font-family="monospace" font-weight="600" font-size="7" fill="${theme === 'monochrome-black' ? '#444' : '#A0A0A0'}" letter-spacing="2.2">DIGITAL CREATIVE &amp; TECHNOLOGY</text>
</svg>`;
  };

  const handleCopySvg = (v: LogoVariant, t: LogoTheme) => {
    const code = getSvgCode(v, t);
    navigator.clipboard.writeText(code);
    setCopiedCode(`${v}-${t}`);
    setTimeout(() => setCopiedCode(null), 2200);
  };

  const handleDownloadSvg = (v: LogoVariant, t: LogoTheme) => {
    const code = getSvgCode(v, t);
    const blob = new Blob([code], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `elevenlab-studio-logo-${v}-${t}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="brand-identity" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-[#A0A0A0] text-xs font-mono tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#4D9FFF]" />
          <span>Brand Identity System</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4 font-display">
          OFFICIAL BRAND LOGO &amp; 3D IDENTITY
        </h2>
        <p className="text-base sm:text-lg text-[#A0A0A0] leading-relaxed">
          A bespoke geometric identity crafted for <strong className="text-[#F5F5F5]">ELEVENLAB STUDIO</strong> — combining the &quot;11&quot; dual monolith concept with digital elevation, spatial 3D extrusion, and precision engineering.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#111111] border border-white/10 max-w-2xl mb-10 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('system')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'system'
              ? 'bg-[#4D9FFF] text-[#080808]'
              : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Logo System</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('3d-studio')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === '3d-studio'
              ? 'bg-[#4D9FFF] text-[#080808]'
              : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
          }`}
        >
          <Box className="w-4 h-4" />
          <span>3D WebGL Studio &amp; Animation</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('applications')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'applications'
              ? 'bg-[#4D9FFF] text-[#080808]'
              : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Brand Applications</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('guidelines')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'guidelines'
              ? 'bg-[#4D9FFF] text-[#080808]'
              : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Specifications &amp; Export</span>
        </button>
      </div>

      {/* =========================================================================
          TAB 1: LOGO SYSTEM & VARIATIONS
          ========================================================================= */}
      {activeTab === 'system' && (
        <div className="space-y-12">
          {/* Main Hero Card: Primary Display */}
          <div className="p-8 sm:p-14 rounded-2xl bg-[#111111] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none select-none">
              <ElevenLabLogoSymbol size={320} theme="dark" />
            </div>

            <div className="max-w-xl space-y-4 mb-8">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4D9FFF]">
                <span>Brand Concept &amp; Core Meaning</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#F5F5F5] font-display">
                The Dual Monolith Emblem
              </h3>
              <p className="text-sm text-[#A0A0A0] leading-relaxed">
                Rather than a literal number 11, the symbol translates Eleven into two ascending architectural monoliths. The 45° chamfered facets embody digital ascent, while the elevated right pillar and cobalt electric crown symbolize 3D spatial innovation.
              </p>
            </div>

            {/* Interactive Theme Switcher */}
            <div className="flex flex-wrap items-center gap-2 mb-8 p-1.5 rounded-xl bg-[#0c0c0c] border border-white/10 w-fit">
              {(
                [
                  { id: 'dark', label: 'Obsidian Studio (Default)' },
                  { id: 'monochrome-white', label: 'Monochrome White' },
                  { id: 'monochrome-black', label: 'Monochrome Black' },
                  { id: 'light', label: 'Light Substrate' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTheme(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    selectedTheme === t.id
                      ? 'bg-[#4D9FFF] text-[#080808] font-bold'
                      : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Stage Canvas */}
            <div
              className={`p-10 sm:p-16 rounded-xl border flex items-center justify-center transition-colors ${
                selectedTheme === 'light'
                  ? 'bg-[#F5F5F5] border-black/10'
                  : selectedTheme === 'monochrome-black'
                  ? 'bg-white border-black/20'
                  : 'bg-[#080808] border-white/10'
              }`}
            >
              <ElevenLabLogo
                variant="primary"
                theme={selectedTheme}
                size="2xl"
                showTagline={true}
              />
            </div>
          </div>

          {/* 4 Core Structural Formats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Primary / Horizontal */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 text-[10px] font-mono text-[#A0A0A0] uppercase">
                  <span>Primary Lockup</span>
                  <span className="text-[#4D9FFF]">Standard</span>
                </div>
                <div className="h-32 bg-[#0a0a0a] rounded-lg border border-white/5 flex items-center justify-center p-4 mb-4">
                  <ElevenLabLogo variant="primary" theme="dark" size="sm" />
                </div>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  The official signature lockup for headers, presentations, and primary digital collateral.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg('primary', 'dark')}
                  className="flex-1 py-2 rounded bg-[#1c1c1c] hover:bg-[#252525] text-xs font-mono text-[#F5F5F5] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedCode === 'primary-dark' ? <Check className="w-3.5 h-3.5 text-[#4D9FFF]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'primary-dark' ? 'Copied' : 'Copy SVG'}</span>
                </button>
              </div>
            </div>

            {/* 2. Symbol Only */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 text-[10px] font-mono text-[#A0A0A0] uppercase">
                  <span>Symbol Only</span>
                  <span className="text-[#4D9FFF]">Icon / Avatar</span>
                </div>
                <div className="h-32 bg-[#0a0a0a] rounded-lg border border-white/5 flex items-center justify-center p-4 mb-4">
                  <ElevenLabLogoSymbol theme="dark" size={56} />
                </div>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Favicon, app icon, social media avatars, and 3D architectural monoliths.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg('symbol', 'dark')}
                  className="flex-1 py-2 rounded bg-[#1c1c1c] hover:bg-[#252525] text-xs font-mono text-[#F5F5F5] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedCode === 'symbol-dark' ? <Check className="w-3.5 h-3.5 text-[#4D9FFF]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'symbol-dark' ? 'Copied' : 'Copy SVG'}</span>
                </button>
              </div>
            </div>

            {/* 3. Stacked Centered */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 text-[10px] font-mono text-[#A0A0A0] uppercase">
                  <span>Stacked Lockup</span>
                  <span className="text-[#4D9FFF]">Vertical</span>
                </div>
                <div className="h-32 bg-[#0a0a0a] rounded-lg border border-white/5 flex items-center justify-center p-4 mb-4">
                  <ElevenLabLogo variant="stacked" theme="dark" size="sm" showTagline={false} />
                </div>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Ideal for splash screens, video end-cards, billboards, and apparel.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg('stacked', 'dark')}
                  className="flex-1 py-2 rounded bg-[#1c1c1c] hover:bg-[#252525] text-xs font-mono text-[#F5F5F5] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedCode === 'stacked-dark' ? <Check className="w-3.5 h-3.5 text-[#4D9FFF]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'stacked-dark' ? 'Copied' : 'Copy SVG'}</span>
                </button>
              </div>
            </div>

            {/* 4. Wordmark Only */}
            <div className="p-6 rounded-xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 text-[10px] font-mono text-[#A0A0A0] uppercase">
                  <span>Wordmark Only</span>
                  <span className="text-[#4D9FFF]">Editorial</span>
                </div>
                <div className="h-32 bg-[#0a0a0a] rounded-lg border border-white/5 flex items-center justify-center p-4 mb-4">
                  <ElevenLabLogo variant="wordmark" theme="dark" size="sm" showTagline={true} />
                </div>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Editorial headers, copyright stamps, document footers, and contract headers.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySvg('wordmark', 'dark')}
                  className="flex-1 py-2 rounded bg-[#1c1c1c] hover:bg-[#252525] text-xs font-mono text-[#F5F5F5] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedCode === 'wordmark-dark' ? <Check className="w-3.5 h-3.5 text-[#4D9FFF]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'wordmark-dark' ? 'Copied' : 'Copy SVG'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: 3D WEBGL STUDIO & CINEMATIC ANIMATION
          ========================================================================= */}
      {activeTab === '3d-studio' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 3D WebGL Canvas */}
            <div className="lg:col-span-8">
              <ThreeDLogoViewer
                interactive={true}
                autoAnimate={true}
                materialMode="matte-graphite"
                showControls={true}
              />
            </div>

            {/* Right Architecture & Material Specs */}
            <div className="lg:col-span-4 flex flex-col justify-between p-8 rounded-2xl bg-[#141414] border border-white/10 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#4D9FFF] mb-3">
                  <Box className="w-4 h-4" />
                  <span>3D Physical Engineering</span>
                </div>
                <h3 className="text-2xl font-bold text-[#F5F5F5] font-display mb-4">
                  Spatial Realism &amp; PBR Shading
                </h3>
                <p className="text-xs text-[#A0A0A0] leading-relaxed mb-6">
                  Rendered with physically accurate extrusions, 45-degree chamfer bevels, metallic micro-roughness, soft studio shadow falloff, and directional electric cobalt rim lighting.
                </p>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#0e0e0e] border border-white/5">
                    <span className="font-mono text-[#F5F5F5] block font-bold">Matte Black Finish</span>
                    <span className="text-[#A0A0A0] text-[11px]">Dark graphite alloy with anisotropic micro-sheen.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0e0e0e] border border-white/5">
                    <span className="font-mono text-[#F5F5F5] block font-bold">Brushed Titanium</span>
                    <span className="text-[#A0A0A0] text-[11px]">High-specular aluminum with 92% metallic response.</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0e0e0e] border border-white/5">
                    <span className="font-mono text-[#4D9FFF] block font-bold">Cobalt Studio Accent</span>
                    <span className="text-[#A0A0A0] text-[11px]">Single restrained #4D9FFF wavelength reflection.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] font-mono text-[#A0A0A0]">
                Interaction: Click &amp; drag 3D stage to orbit • Replay cinematic intro anytime.
              </div>
            </div>
          </div>

          {/* Cinematic Animation Storyboard */}
          <div className="p-8 rounded-2xl bg-[#111111] border border-white/10">
            <h4 className="text-lg font-bold text-[#F5F5F5] font-display mb-6">
              Cinematic Logo Sequence Storyboard (6.5s)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#161616] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono text-[#4D9FFF] font-bold">STAGE 01 • 0.0s - 1.3s</span>
                <h5 className="text-sm font-bold text-[#F5F5F5]">Darkness to Glow</h5>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Pure dark obsidian canvas. Directional studio keylight awakens with gentle luminous sweep.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#161616] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono text-[#4D9FFF] font-bold">STAGE 02 • 1.3s - 3.2s</span>
                <h5 className="text-sm font-bold text-[#F5F5F5]">Depth Revelation</h5>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Dual &quot;11&quot; monoliths emerge in physical 3D space with chamfered bevels reflecting rim light.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#161616] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono text-[#4D9FFF] font-bold">STAGE 03 • 3.2s - 5.2s</span>
                <h5 className="text-sm font-bold text-[#F5F5F5]">Wordmark Tracking</h5>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Symbol rotates smoothly into architectural isometric angle; ELEVENLAB typography locks in.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#161616] border border-white/5 space-y-2">
                <span className="text-[10px] font-mono text-[#4D9FFF] font-bold">STAGE 04 • 5.2s - 6.5s</span>
                <h5 className="text-sm font-bold text-[#F5F5F5]">Resting State</h5>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  STUDIO descriptor appears; cobalt beacon settles into clean, premium resting stance.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: BRAND APPLICATIONS & MOCKUPS
          ========================================================================= */}
      {activeTab === 'applications' && (
        <div className="space-y-12">
          {/* Applications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1. Luxury Foil Business Card (Interactive Flip) */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">01 • Business Card</span>
                  <button
                    type="button"
                    onClick={() => setCardFlipped(!cardFlipped)}
                    className="text-[10px] font-mono text-[#4D9FFF] px-2 py-0.5 rounded bg-[#1c1c1c] border border-white/10 hover:border-[#4D9FFF] cursor-pointer"
                  >
                    Flip Card ({cardFlipped ? 'Back' : 'Front'})
                  </button>
                </div>

                {/* 3D Card Simulation */}
                <div
                  onClick={() => setCardFlipped(!cardFlipped)}
                  className="w-full h-48 rounded-xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-500 shadow-xl border border-white/15"
                  style={{
                    backgroundColor: cardFlipped ? '#0c0c0c' : '#141414',
                    transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {!cardFlipped ? (
                    <>
                      <div className="flex justify-between items-start">
                        <ElevenLabLogoSymbol theme="dark" size={32} />
                        <span className="text-[9px] font-mono tracking-widest text-[#4D9FFF]">EST. 2026</span>
                      </div>
                      <div>
                        <span className="text-lg font-display font-extrabold text-[#F5F5F5] block">
                          ELEVENLAB STUDIO
                        </span>
                        <span className="text-[9px] font-mono text-[#A0A0A0] tracking-widest uppercase">
                          Digital Creative &amp; Technology
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col justify-between h-full" style={{ transform: 'scaleX(-1)' }}>
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-[#F5F5F5] block">FOUNDERS &amp; DIRECTORS</span>
                        <span className="text-[10px] font-mono text-[#4D9FFF]">Pavitra • Manthan • Harsh</span>
                      </div>
                      <div className="text-[10px] font-mono text-[#A0A0A0] space-y-0.5">
                        <div>+91 9081777443</div>
                        <div className="text-[#F5F5F5]">elevenlabs.studio2026@gmail.com</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                Black 600gsm soft-touch cotton stock with spot-gloss UV and electric blue edge gilding.
              </p>
            </div>

            {/* 2. Instagram Profile Avatar & Verified Post */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">02 • Social Media</span>
                  <Instagram className="w-4 h-4 text-[#A0A0A0]" />
                </div>

                <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/10 space-y-4">
                  {/* IG Profile Row */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#161616] border-2 border-[#4D9FFF] flex items-center justify-center p-1">
                      <ElevenLabLogoSymbol theme="dark" size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-[#F5F5F5]">elevenlab.studio</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#4D9FFF] inline-block" />
                      </div>
                      <span className="text-[10px] font-mono text-[#A0A0A0]">Digital Creative &amp; 3D Agency</span>
                    </div>
                  </div>

                  {/* Post Mockup */}
                  <div className="h-28 rounded-lg bg-[#141414] border border-white/5 flex flex-col items-center justify-center p-3 text-center">
                    <ElevenLabLogo variant="stacked" theme="dark" size="xs" showTagline={false} />
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                High-contrast circular avatar icon optimized for Instagram, X (Twitter), and LinkedIn.
              </p>
            </div>

            {/* 3. Studio Laptop Laser Engraving */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">03 • Hardware Engraving</span>
                  <Laptop className="w-4 h-4 text-[#A0A0A0]" />
                </div>

                <div className="h-48 rounded-xl bg-[#181818] border border-white/15 p-6 flex flex-col items-center justify-center shadow-inner relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/5" />
                  <div className="p-4 rounded-xl bg-[#111111]/80 border border-white/10 flex items-center justify-center">
                    <ElevenLabLogoSymbol theme="monochrome-white" size={44} />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#A0A0A0] mt-3">
                    SPACE GRAY ANODIZED
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                Laser-etched titanium &amp; aluminum hardware application for company workstations.
              </p>
            </div>

            {/* 4. Smartphone Dynamic Lockscreen */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">04 • Mobile Lockscreen</span>
                  <Smartphone className="w-4 h-4 text-[#A0A0A0]" />
                </div>

                <div className="w-full max-w-[200px] mx-auto h-52 rounded-2xl bg-[#080808] border-2 border-white/20 p-3 flex flex-col justify-between shadow-2xl">
                  <div className="flex justify-between items-center text-[9px] font-mono text-[#A0A0A0] px-1">
                    <span>09:41</span>
                    <div className="w-8 h-2 rounded-full bg-white/20" />
                  </div>
                  <div className="text-center">
                    <ElevenLabLogoSymbol theme="dark" size={32} />
                    <span className="text-[10px] font-bold text-[#F5F5F5] font-display block mt-1">
                      ELEVENLAB
                    </span>
                  </div>
                  <div className="w-12 h-1 rounded-full bg-white/40 mx-auto" />
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                Mobile app icon and OLED lockscreen graphic for client portals.
              </p>
            </div>

            {/* 5. Website Header Integration */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">05 • Website Header</span>
                  <Globe className="w-4 h-4 text-[#A0A0A0]" />
                </div>

                <div className="h-52 rounded-xl bg-[#0a0a0a] border border-white/10 p-3 flex flex-col justify-between">
                  <div className="p-2.5 rounded-lg bg-[#141414] border border-white/10 flex items-center justify-between">
                    <ElevenLabLogo variant="primary" theme="dark" size="xs" showTagline={false} />
                    <div className="flex gap-1.5">
                      <span className="w-8 h-2 rounded bg-white/10" />
                      <span className="w-8 h-2 rounded bg-white/10" />
                      <span className="w-8 h-2 rounded bg-[#4D9FFF]" />
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <span className="text-xs font-bold text-[#F5F5F5] block">Clean Navbar Signature</span>
                    <span className="text-[10px] text-[#A0A0A0]">Sharp legibility at 28px height.</span>
                  </div>
                  <div className="h-2 rounded bg-white/5" />
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                Fixed navbar lockup ensuring immediate brand recognition across device viewports.
              </p>
            </div>

            {/* 6. Physical 3D Spatial Monolith */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#A0A0A0] uppercase">06 • Spatial Monolith</span>
                  <Box className="w-4 h-4 text-[#A0A0A0]" />
                </div>

                <div className="h-52 rounded-xl bg-[#0e0e0e] border border-white/10 p-4 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-20 rounded-lg bg-[#1a1a1a] border-2 border-[#4D9FFF] flex items-center justify-center rotate-6 shadow-2xl shadow-[#4D9FFF]/20">
                    <ElevenLabLogoSymbol theme="dark" size={36} />
                  </div>
                  <span className="text-[10px] font-mono text-[#4D9FFF] mt-4 font-bold">
                    3D STUDIO PEDESTAL
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#A0A0A0] mt-4 leading-relaxed">
                Studio showroom architectural sculpture and WebGL 3D world centerpiece.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: SPECIFICATIONS & EXPORT CENTER
          ========================================================================= */}
      {activeTab === 'guidelines' && (
        <div className="space-y-10">
          {/* Color Palette Tokens */}
          <div className="p-8 rounded-2xl bg-[#111111] border border-white/10">
            <h4 className="text-lg font-bold text-[#F5F5F5] font-display mb-6">
              Official Color Tokens &amp; Value System
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-[#080808] border border-white/10 space-y-2">
                <div className="w-full h-12 rounded-lg bg-[#080808] border border-white/20" />
                <span className="text-xs font-bold text-[#F5F5F5] block">Studio Obsidian</span>
                <span className="text-[11px] font-mono text-[#A0A0A0] block">HEX: #080808</span>
                <span className="text-[10px] font-mono text-[#4D9FFF]">Primary Canvas</span>
              </div>

              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2">
                <div className="w-full h-12 rounded-lg bg-[#141414] border border-white/20" />
                <span className="text-xs font-bold text-[#F5F5F5] block">Dark Graphite</span>
                <span className="text-[11px] font-mono text-[#A0A0A0] block">HEX: #141414</span>
                <span className="text-[10px] font-mono text-[#4D9FFF]">Surface &amp; Cards</span>
              </div>

              <div className="p-4 rounded-xl bg-[#4D9FFF] border border-white/10 space-y-2">
                <div className="w-full h-12 rounded-lg bg-[#4D9FFF]" />
                <span className="text-xs font-bold text-[#080808] block">Electric Cobalt</span>
                <span className="text-[11px] font-mono text-[#080808] font-bold block">HEX: #4D9FFF</span>
                <span className="text-[10px] font-mono text-[#080808]">Studio Accent</span>
              </div>

              <div className="p-4 rounded-xl bg-[#F5F5F5] border border-white/10 space-y-2">
                <div className="w-full h-12 rounded-lg bg-[#F5F5F5]" />
                <span className="text-xs font-bold text-[#080808] block">Architectural White</span>
                <span className="text-[11px] font-mono text-[#333] block">HEX: #F5F5F5</span>
                <span className="text-[10px] font-mono text-[#333]">Primary Typography</span>
              </div>
            </div>
          </div>

          {/* Quick Export Downloads Matrix */}
          <div className="p-8 rounded-2xl bg-[#141414] border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-lg font-bold text-[#F5F5F5] font-display">
                  Asset Export Suite
                </h4>
                <p className="text-xs text-[#A0A0A0] mt-1">
                  Ready-to-use production vector SVG files formatted with clean paths and proper viewport scaling.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#0d0d0d] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#F5F5F5] block">Primary Lockup (Dark)</span>
                  <span className="text-[10px] font-mono text-[#A0A0A0]">Vector SVG • 240x64</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg('primary', 'dark')}
                  className="p-2.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold cursor-pointer"
                  title="Download SVG"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#0d0d0d] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#F5F5F5] block">Symbol Icon (Square)</span>
                  <span className="text-[10px] font-mono text-[#A0A0A0]">Vector SVG • 64x64</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg('symbol', 'dark')}
                  className="p-2.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold cursor-pointer"
                  title="Download SVG"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#0d0d0d] border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#F5F5F5] block">Stacked Lockup (Light/Print)</span>
                  <span className="text-[10px] font-mono text-[#A0A0A0]">Vector SVG • 180x180</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadSvg('stacked', 'monochrome-black')}
                  className="p-2.5 rounded-lg bg-[#4D9FFF] hover:bg-[#68aeff] text-[#080808] font-bold cursor-pointer"
                  title="Download SVG"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
