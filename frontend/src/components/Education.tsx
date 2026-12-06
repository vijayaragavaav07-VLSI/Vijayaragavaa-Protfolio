import React from 'react';
import type { Education as EducationType } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { GraduationCap, Award } from 'lucide-react';

interface EducationProps {
  education: EducationType[];
}

export const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="education">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="07"
          label="U7 // SYSTEM BUS"
          title="EDUCATION"
          meta="ACADEMIC TIMELINE & COURSEWORK"
        />

        <div className="space-y-5">
          {education.filter((e) => !e.hide).map((item) => (
            <div
              key={item.inst}
              className="silicon-panel p-6 sm:p-8 border-l-4 border-l-[#fb923c]"
            >
              <div className="flex flex-wrap justify-between items-center gap-3 font-mono text-xs text-[#9ca3af] uppercase tracking-wider mb-3">
                <span className="flex items-center gap-2 text-[#fb923c]">
                  <GraduationCap className="w-4 h-4" />
                  {item.dur}
                </span>
                {item.score && (
                  <span className="text-[#fbbf24] font-bold px-3 py-1 border border-[#f59e0b]/40 rounded-md bg-[#f59e0b]/10 flex items-center gap-1.5 text-[11px]">
                    <Award className="w-3.5 h-3.5" />
                    {item.score}
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight mb-1.5">
                {item.inst}
              </h3>

              <div className="font-mono text-xs sm:text-sm text-[#fbbf24] mb-4">
                {item.degree} — {item.dept}
              </div>

              <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
