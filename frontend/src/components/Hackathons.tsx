import React from 'react';
import type { Hackathon } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { CheckCircle2, ArrowRight, Trophy } from 'lucide-react';

interface HackathonsProps {
  hackathons: Hackathon[];
  onExamineArchitecture: (hackathon: Hackathon) => void;
}

export const Hackathons: React.FC<HackathonsProps> = ({ hackathons, onExamineArchitecture }) => {
  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="hackathons">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="04"
          label="U4 // PROCESSING UNIT"
          title="HACKATHONS & HARDWARE SPRINTS"
          meta="COMPETITIVE ENGINEERING TIMELINE"
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[#f59e0b]/35 space-y-8">
          {hackathons.filter((h) => !h.hide).map((item) => (
            <div key={item.title} className="relative">
              {/* Timeline Node */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-[#fbbf24] border-4 border-[#0c0d10] shadow-[0_0_14px_rgba(251,191,36,0.8)]" />

              <div className="silicon-panel p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0c0d10] font-mono font-bold text-[11px] px-3 py-1 rounded-md tracking-wider uppercase flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5" />
                        {item.award}
                      </span>
                      <span className="font-mono text-xs text-[#fb923c] tracking-widest uppercase">
                        {item.level}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase text-white tracking-tight mb-3">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-5">
                      {item.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-mono">
                      <div className="border border-white/10 bg-[#0e1015]/90 p-3 rounded-xl">
                        <small className="block text-[9.5px] text-[#9ca3af] uppercase tracking-wider mb-1">
                          Role
                        </small>
                        <span className="text-xs font-semibold text-white">{item.role}</span>
                      </div>
                      <div className="border border-white/10 bg-[#0e1015]/90 p-3 rounded-xl">
                        <small className="block text-[9.5px] text-[#9ca3af] uppercase tracking-wider mb-1">
                          Team Size
                        </small>
                        <span className="text-xs font-semibold text-white">{item.team}</span>
                      </div>
                      <div className="border border-white/10 bg-[#0e1015]/90 p-3 rounded-xl">
                        <small className="block text-[9.5px] text-[#9ca3af] uppercase tracking-wider mb-1">
                          Outcome
                        </small>
                        <b className="text-xs font-bold text-[#34d399]">{item.outcome}</b>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    {item.img && (
                      <button
                        onClick={() => onExamineArchitecture(item)}
                        className="btn-primary py-2 px-4 text-xs min-h-[38px]"
                      >
                        <span>Inspect Prototype</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <span className="font-mono text-[11px] text-[#9ca3af] flex items-center gap-1.5 uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#fbbf24]" />
                      Verified Accreditation
                    </span>
                  </div>
                </div>

                {item.img && (
                  <div className="lg:col-span-5">
                    <div
                      onClick={() => onExamineArchitecture(item)}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0e1015] cursor-pointer group hover:border-[#f59e0b]/70 transition-all"
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-[#0c0d10]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="font-mono text-xs text-[#fbbf24] bg-[#16181f]/95 border border-[#f59e0b]/50 px-3.5 py-1.5 rounded-lg uppercase tracking-wider">
                          Examine Bench ↗
                        </span>
                      </div>
                    </div>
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
