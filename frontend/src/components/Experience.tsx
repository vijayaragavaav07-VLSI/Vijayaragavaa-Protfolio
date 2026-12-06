import React from 'react';
import type { Experience as ExperienceType } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { Briefcase } from 'lucide-react';

interface ExperienceProps {
  experience: ExperienceType[];
}

export const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  const activeExperience = experience.filter((e) => !e.hide);

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="experience">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="08"
          label="U8 // I/O CONTROLLER"
          title="EXPERIENCE"
          meta="LABORATORY & ENGINEERING CONTRIBUTIONS"
        />

        {activeExperience.length > 0 ? (
          <div className="space-y-5">
            {activeExperience.map((item) => {
              const techList = item.tech.split(',').map((t) => t.trim()).filter(Boolean);

              return (
                <div
                  key={`${item.org}-${item.role}`}
                  className="silicon-panel p-6 sm:p-8 border-l-4 border-l-[#f59e0b]"
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-[#fbbf24] uppercase tracking-wider mb-3">
                    <Briefcase className="w-4 h-4" />
                    <span>{item.dur}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight mb-2">
                    {item.role} <span className="text-[#fb923c]">·</span> {item.org}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-5">
                    {item.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {techList.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-[#0e1015] text-[#fb923c] font-mono text-[10.5px] px-2.5 py-1 rounded-md tracking-wider uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="silicon-panel font-mono text-xs text-[#9ca3af] p-8 text-center tracking-wider uppercase">
            Dedicated to academic VLSI research, RTL architecture &amp; embedded systems laboratory prototypes.
          </div>
        )}
      </div>
    </section>
  );
};
