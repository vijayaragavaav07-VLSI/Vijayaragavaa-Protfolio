import React from 'react';

interface SectionHeaderProps {
  num: string;
  label: string;
  title: string;
  meta: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ num, label, title, meta }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5 mb-9">
      <div>
        <div className="font-mono text-[11px] text-[#fbbf24] tracking-[0.22em] uppercase mb-2 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#f59e0b] shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
          <span>{num} // {label}</span>
        </div>
        <h2
          className="font-extrabold tracking-tight text-white leading-none"
          style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)' }}
        >
          {title}
        </h2>
      </div>
      <div className="font-mono text-[10.5px] sm:text-xs text-[#9ca3af] tracking-[0.16em] uppercase flex items-center gap-2.5">
        <span className="hidden sm:inline-block w-8 h-[1px] bg-gradient-to-r from-[#f59e0b]/70 to-transparent" />
        <span>{meta}</span>
      </div>
    </div>
  );
};
