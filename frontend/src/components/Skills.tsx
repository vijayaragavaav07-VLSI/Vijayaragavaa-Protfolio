import React, { useState } from 'react';
import type { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { Cpu } from 'lucide-react';

interface SkillsProps {
  skills: SkillCategory[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const [filter, setFilter] = useState<string>('ALL');

  const visibleSkills = skills.filter((s) => !s.hide);
  const categories = ['ALL', ...Array.from(new Set(visibleSkills.map((s) => s.name)))];

  const filteredSkills =
    filter === 'ALL'
      ? visibleSkills
      : visibleSkills.filter((s) => s.name.toUpperCase() === filter.toUpperCase());

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="skills">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="02"
          label="U2 // ALU UNIT"
          title="TECHNICAL CAPABILITY MATRIX"
          meta="SILICON TO SYSTEM • CATEGORY FILTER"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-mono text-[11px] px-3.5 py-2 rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0c0d10] font-bold shadow-[0_0_18px_rgba(245,158,11,0.35)]'
                    : 'bg-[#16181f]/80 text-[#9ca3af] border border-white/10 hover:border-[#fb923c]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Capability Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const skillItems = skill.items
              .split('\n')
              .filter(Boolean)
              .map((line) => {
                const [name, detail] = line.split('|');
                return {
                  name: (name || '').trim(),
                  detail: (detail || '').trim(),
                };
              });

            return (
              <div
                key={skill.name}
                className="silicon-panel p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#1c1f27] border border-[#f59e0b]/40 flex items-center justify-center text-[#fbbf24] shrink-0">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold uppercase text-white tracking-tight">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] font-semibold tracking-widest px-2 py-0.5 border border-[#fb923c]/40 rounded bg-[#fb923c]/10 text-[#fb923c] uppercase shrink-0">
                      {skill.tag}
                    </span>
                  </div>

                  <p className="text-xs text-[#9ca3af] mb-5 leading-relaxed">
                    {skill.desc}
                  </p>

                  <div className="divide-y divide-white/10 border-t border-white/10">
                    {skillItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-2.5 flex justify-between items-center gap-3 font-mono text-xs"
                      >
                        <span className="font-semibold text-white text-[11.5px]">
                          {item.name}
                        </span>
                        <span className="text-[#fb923c] text-right text-[10.5px]">
                          {item.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {skill.foot && (
                  <div className="font-mono text-[10px] text-[#fbbf24]/85 pt-3 mt-4 border-t border-white/10 uppercase tracking-wider">
                    {skill.foot}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
