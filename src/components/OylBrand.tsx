import React from 'react';

/**
 * Symbol-only geometric OYL peak emblem.
 * Suitable for favicons, app icons, splash screens, and compact navigation.
 */
export const OylLogoMark: React.FC<{
  size?: number;
  monochrome?: 'light' | 'dark';
  className?: string;
}> = ({ size = 28, monochrome, className = '' }) => {
  const primary = monochrome === 'light' ? '#FFFFFF' : monochrome === 'dark' ? '#111111' : '#E5484D';
  const secondary =
    monochrome === 'light' ? '#E5E7EB' : monochrome === 'dark' ? '#374151' : '#C92F3A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M20 5L35 33H26.8L20 20.2L14.2 31L20.8 25.5L23.5 33H5L20 5Z" fill={primary} />
      <path d="M20 14.5L23.6 21.2L20 19.6L16.4 21.2L20 14.5Z" fill={secondary} />
    </svg>
  );
};

/**
 * Wordmark-only text lockup.
 */
export const OylWordmarkText: React.FC<{
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ dark = false, size = 'md', className = '' }) => {
  const sizeClass = size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-sm' : 'text-base';
  return (
    <span
      className={`font-bold tracking-[0.16em] uppercase whitespace-nowrap leading-none ${
        dark ? 'text-white' : 'text-[#111111]'
      } ${sizeClass} ${className}`}
    >
      OYL
    </span>
  );
};

/**
 * Primary horizontal brand lockup (symbol + wordmark + optional tagline).
 */
export const OylPrimaryLogo: React.FC<{
  markSize?: number;
  dark?: boolean;
  showTagline?: boolean;
  className?: string;
}> = ({ markSize = 26, dark = false, showTagline = false, className = '' }) => (
  <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
    <OylLogoMark size={markSize} />
    <div className="leading-none">
      <OylWordmarkText dark={dark} size={showTagline ? 'lg' : 'md'} className="block" />
      {showTagline && (
        <span
          className={`block text-[11px] font-medium mt-1 whitespace-nowrap ${
            dark ? 'text-white/75' : 'text-[#6B7280]'
          }`}
        >
          Own Your Life
        </span>
      )}
    </div>
  </div>
);

/**
 * Compact mobile header logo lockup.
 */
export const OylCompactLogo: React.FC<{
  dark?: boolean;
  className?: string;
}> = ({ dark = false, className = '' }) => (
  <OylPrimaryLogo markSize={22} dark={dark} showTagline={false} className={className} />
);

/**
 * App icon tile preview (matches /public/icon.svg).
 */
export const OylAppIconTile: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 48, className = '' }) => (
  <div
    className={`inline-flex items-center justify-center rounded-[22%] bg-[#0D0D10] shrink-0 ${className}`}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <OylLogoMark size={Math.round(size * 0.64)} />
  </div>
);

/**
 * Alias preserved for existing imports.
 */
export const OylWordmark = OylPrimaryLogo;
