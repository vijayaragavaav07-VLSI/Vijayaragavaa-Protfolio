import React from 'react';
import type { Achievement } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Award } from 'lucide-react';
import { sanitizeUrl } from '../utils/security';

interface AchievementsProps {
  achievements: Achievement[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="achievements">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="05"
          label="U5 // REGISTER BANK"
          title="AWARDS & HONORS"
          meta="COMPETITIONS & LEADERSHIP RECOGNITION"
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[#fb923c]/35 space-y-6">
          {achievements.filter((a) => !a.hide).map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-[#fb923c] border-4 border-[#0c0d10] shadow-[0_0_12px_rgba(251,146,60,0.75)]" />

              <div className="silicon-panel p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="font-mono text-xs text-[#fbbf24] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>
                      {item.org} {item.date ? `• ${item.date}` : ''}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white uppercase tracking-tight mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                    {item.desc}
                  </p>

                  {item.link && item.link !== '#' && sanitizeUrl(item.link) !== '#' && (
                    <div className="mt-4">
                      <a
                        href={sanitizeUrl(item.link)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#fb923c] hover:underline uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>

                {item.img && (
                  <div className="w-full md:w-56 h-36 overflow-hidden rounded-xl border border-white/10 bg-[#0e1015] shrink-0">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
