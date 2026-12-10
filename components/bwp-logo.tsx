import React from 'react';

interface BwpLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BwpLogo({ variant = 'dark', className = '' }: BwpLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#212824]' : 'text-white';
  const subColor = variant === 'dark' ? 'text-[#59645D]' : 'text-[#CBF780]';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span
        aria-hidden="true"
        className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#212824] border border-[#34483B] text-[#CBF780] font-mono text-[11px] sm:text-xs font-bold tracking-tighter shrink-0"
      >
        BWP
      </span>
      <span className={`font-bold tracking-tight text-sm sm:text-base ${textColor}`}>
        BWP InfraDesign <span className={`font-semibold ${subColor}`}>Studio</span>
      </span>
    </span>
  );
}
