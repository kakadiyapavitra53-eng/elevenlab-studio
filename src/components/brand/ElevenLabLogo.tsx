import React from 'react';

export type LogoVariant = 'primary' | 'symbol' | 'horizontal' | 'stacked' | 'wordmark';
export type LogoTheme = 'dark' | 'light' | 'monochrome-white' | 'monochrome-black' | 'cobalt';

interface ElevenLabLogoProps {
  variant?: LogoVariant;
  theme?: LogoTheme;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'custom';
  className?: string;
  showTagline?: boolean;
  animated?: boolean;
}

export const ElevenLabLogoSymbol: React.FC<{
  theme?: LogoTheme;
  className?: string;
  size?: number;
}> = ({ theme = 'dark', className = '', size = 32 }) => {
  // Theme-based colors
  const isMonoWhite = theme === 'monochrome-white';
  const isMonoBlack = theme === 'monochrome-black';

  const leftPillarColor = isMonoWhite
    ? '#FFFFFF'
    : isMonoBlack
    ? '#0A0A0A'
    : '#F5F5F5';

  const rightPillarColor = isMonoWhite
    ? '#E0E0E0'
    : isMonoBlack
    ? '#1A1A1A'
    : '#D8D8D8';

  const accentFacetColor = isMonoWhite
    ? '#FFFFFF'
    : isMonoBlack
    ? '#000000'
    : '#4D9FFF';

  const depthFacetColor = isMonoWhite
    ? 'rgba(255,255,255,0.4)'
    : isMonoBlack
    ? 'rgba(0,0,0,0.4)'
    : '#252A36';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-label="ElevenLab Studio Symbol"
    >
      <defs>
        {/* Subtle dynamic metallic gradient */}
        <linearGradient id="el-left-pillar" x1="16" y1="18" x2="34" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={leftPillarColor} />
          <stop offset="100%" stopColor={isMonoWhite ? '#CCCCCC' : isMonoBlack ? '#222222' : '#B8B8B8'} />
        </linearGradient>

        <linearGradient id="el-right-pillar" x1="38" y1="10" x2="56" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={rightPillarColor} />
          <stop offset="100%" stopColor={isMonoWhite ? '#AAAAAA' : isMonoBlack ? '#333333' : '#909090'} />
        </linearGradient>

        <linearGradient id="el-accent-glow" x1="38" y1="10" x2="54" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accentFacetColor} />
          <stop offset="100%" stopColor={isMonoWhite ? '#FFFFFF' : isMonoBlack ? '#000000' : '#2A72DB'} />
        </linearGradient>
      </defs>

      {/* Left Monolith Pillar ("1" with 45° chamfer and architectural depth) */}
      {/* Base Front Face */}
      <path
        d="M14 26L26 14V54L14 54V26Z"
        fill="url(#el-left-pillar)"
      />
      {/* Left Monolith Top Chamfer Facet */}
      <path
        d="M14 26L26 14L32 20L20 32L14 26Z"
        fill={depthFacetColor}
        opacity={0.85}
      />
      {/* Left Monolith Inner Side Depth */}
      <path
        d="M26 14L32 20V48L26 54V14Z"
        fill={depthFacetColor}
      />

      {/* Right Monolith Pillar ("1" with elevated isometric step & Electric Blue Cobalt Facet) */}
      {/* Right Monolith Front Face */}
      <path
        d="M36 20L48 8V48L36 48V20Z"
        fill="url(#el-right-pillar)"
      />
      {/* Right Monolith Electric Blue Crown Accent Facet */}
      <path
        d="M36 20L48 8L54 14L42 26L36 20Z"
        fill="url(#el-accent-glow)"
      />
      {/* Right Monolith Inner Depth Edge */}
      <path
        d="M48 8L54 14V42L48 48V8Z"
        fill={isMonoWhite ? '#FFFFFF' : isMonoBlack ? '#000000' : '#4D9FFF'}
        opacity={isMonoWhite || isMonoBlack ? 0.7 : 0.9}
      />

      {/* Base Precision Dot Accent (Digital Node) */}
      <rect
        x="24"
        y="58"
        width="16"
        height="2.5"
        rx="1.25"
        fill={accentFacetColor}
      />
    </svg>
  );
};

export const ElevenLabLogo: React.FC<ElevenLabLogoProps> = ({
  variant = 'primary',
  theme = 'dark',
  size = 'md',
  className = '',
  showTagline = true,
}) => {
  // Size metrics
  const sizeConfig = {
    xs: { symbolSize: 20, primaryText: 'text-xs', secondaryText: 'text-[8px]', gap: 'gap-1.5' },
    sm: { symbolSize: 26, primaryText: 'text-sm', secondaryText: 'text-[9px]', gap: 'gap-2' },
    md: { symbolSize: 34, primaryText: 'text-base', secondaryText: 'text-[10px]', gap: 'gap-2.5' },
    lg: { symbolSize: 44, primaryText: 'text-xl', secondaryText: 'text-xs', gap: 'gap-3' },
    xl: { symbolSize: 56, primaryText: 'text-2xl sm:text-3xl', secondaryText: 'text-xs sm:text-sm', gap: 'gap-4' },
    '2xl': { symbolSize: 72, primaryText: 'text-4xl sm:text-5xl', secondaryText: 'text-sm sm:text-base', gap: 'gap-5' },
    custom: { symbolSize: 34, primaryText: 'text-base', secondaryText: 'text-[10px]', gap: 'gap-2.5' },
  }[size];

  // Theme text styling
  const isMonoWhite = theme === 'monochrome-white';
  const isMonoBlack = theme === 'monochrome-black';
  const isLight = theme === 'light';

  const primaryTextColor = isMonoWhite
    ? 'text-white'
    : isMonoBlack
    ? 'text-black'
    : isLight
    ? 'text-[#0e0e0e]'
    : 'text-[#F5F5F5]';

  const secondaryTextColor = isMonoWhite
    ? 'text-white/80'
    : isMonoBlack
    ? 'text-black/80'
    : isLight
    ? 'text-[#444444]'
    : 'text-[#A0A0A0]';

  const studioAccentColor = isMonoWhite
    ? 'text-white'
    : isMonoBlack
    ? 'text-black'
    : 'text-[#4D9FFF]';

  // 1. Symbol Only
  if (variant === 'symbol') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <ElevenLabLogoSymbol theme={theme} size={sizeConfig.symbolSize} />
      </div>
    );
  }

  // 2. Wordmark Only
  if (variant === 'wordmark') {
    return (
      <div className={`inline-flex flex-col ${className}`}>
        <div className="flex items-baseline gap-1.5">
          <span className={`font-display font-extrabold tracking-tight uppercase ${primaryTextColor} ${sizeConfig.primaryText}`}>
            ELEVENLAB
          </span>
          <span className={`font-mono font-bold tracking-widest uppercase text-[10px] ${studioAccentColor}`}>
            STUDIO
          </span>
        </div>
        {showTagline && (
          <span className={`font-mono uppercase tracking-[0.2em] ${secondaryTextColor} ${sizeConfig.secondaryText}`}>
            DIGITAL CREATIVE & TECHNOLOGY
          </span>
        )}
      </div>
    );
  }

  // 3. Stacked Lockup (Symbol centered above Wordmark)
  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${sizeConfig.gap} ${className}`}>
        <ElevenLabLogoSymbol theme={theme} size={sizeConfig.symbolSize * 1.3} />
        <div className="flex flex-col items-center">
          <span className={`font-display font-extrabold tracking-tight uppercase ${primaryTextColor} ${sizeConfig.primaryText}`}>
            ELEVENLAB
          </span>
          <span className={`font-mono font-bold tracking-[0.25em] uppercase mt-0.5 ${studioAccentColor} ${sizeConfig.secondaryText}`}>
            STUDIO
          </span>
          {showTagline && (
            <span className={`font-mono uppercase tracking-[0.18em] mt-1.5 opacity-80 ${secondaryTextColor} text-[9px]`}>
              DIGITAL • CREATIVE • 3D
            </span>
          )}
        </div>
      </div>
    );
  }

  // 4. Primary / Horizontal Lockup (Symbol on left, Wordmark on right)
  return (
    <div className={`inline-flex items-center ${sizeConfig.gap} ${className}`}>
      <ElevenLabLogoSymbol theme={theme} size={sizeConfig.symbolSize} />
      <div className="flex flex-col justify-center text-left leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className={`font-display font-extrabold tracking-tight uppercase leading-tight ${primaryTextColor} ${sizeConfig.primaryText}`}>
            ELEVENLAB
          </span>
          <span className={`font-mono font-bold tracking-widest uppercase ${studioAccentColor} text-[10px] leading-tight`}>
            STUDIO
          </span>
        </div>
        {showTagline && (
          <span className={`font-mono uppercase tracking-[0.18em] ${secondaryTextColor} ${sizeConfig.secondaryText} mt-0.5`}>
            DIGITAL CREATIVE & TECHNOLOGY
          </span>
        )}
      </div>
    </div>
  );
};
