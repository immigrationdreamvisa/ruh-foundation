import React from 'react';

interface RuhLogoProps {
  variant?: 'full' | 'compact' | 'monogram';
  tone?: 'dark' | 'light' | 'cobalt';
  className?: string;
  showTagline?: boolean;
}

/**
 * Official Royal University Hospital Foundation identity.
 * Uses the authentic cross emblem and RUH FOUNDATION wordmark lockup.
 */
export const RuhLogo: React.FC<RuhLogoProps> = ({
  variant = 'full',
  tone = 'dark',
  className = '',
  showTagline = false,
}) => {
  const isLight = tone === 'light';
  const logoSrc = isLight ? '/ruh-logo-white.png' : '/ruh-logo-transparent.png';
  const markSrc = isLight ? '/ruh-mark-white.png' : '/ruh-mark.png';

  if (variant === 'monogram') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src={markSrc}
          alt="Royal University Hospital Foundation"
          className="h-7 w-auto object-contain select-none"
          loading="eager"
        />
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src={logoSrc}
          alt="Royal University Hospital Foundation"
          className="h-7 sm:h-8 w-auto object-contain select-none"
          loading="eager"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <img
        src={logoSrc}
        alt="Royal University Hospital Foundation"
        className="h-10 sm:h-12 w-auto object-contain select-none"
        loading="eager"
      />
      {showTagline && (
        <span
          className={`font-sans text-[10px] font-medium uppercase tracking-[0.16em] leading-none mt-2.5 ${
            isLight ? 'text-[#B9B8B3]' : 'text-[#171717]/70'
          }`}
        >
          Royal University Hospital · Saskatoon
        </span>
      )}
    </span>
  );
};
