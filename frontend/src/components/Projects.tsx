import React, { useState } from 'react';
import type { Project } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Cpu, Layers } from 'lucide-react';
import { sanitizeUrl } from '../utils/security';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [filter, setFilter] = useState<'ALL' | 'HARDWARE' | 'IOT'>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const visibleProjects = projects.filter((p) => !p.hide);

  const filteredProjects = visibleProjects.filter((p) => {
    if (filter === 'ALL') return true;
    const combined = `${p.title} ${p.tags} ${p.subtitle}`.toUpperCase();
    if (filter === 'HARDWARE') {
      return combined.includes('VERILOG') || combined.includes('RTL') || combined.includes('FPGA') || combined.includes('HARDWARE');
    }
    if (filter === 'IOT') {
      return combined.includes('IOT') || combined.includes('ESP32') || combined.includes('ARDUINO') || combined.includes('SMART');
    }
    return true;
  });

  const activeProject = filteredProjects[selectedIndex] || filteredProjects[0];

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="projects">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="03"
          label="U3 // MEMORY ARRAY"
          title="ENGINEERING PROJECTS"
          meta="SYNTHESIZABLE RTL & EMBEDDED ARCHITECTURES"
        />

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['ALL', 'HARDWARE', 'IOT'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setSelectedIndex(0);
              }}
              className={`font-mono text-[11px] px-3.5 py-2 rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0c0d10] font-bold shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                  : 'bg-[#16181f]/80 text-[#9ca3af] border border-white/10 hover:border-[#fb923c]/50 hover:text-white'
              }`}
            >
              {cat === 'HARDWARE' ? 'RTL & FPGA Hardware' : cat === 'IOT' ? 'Embedded & IoT' : 'All Builds'}
            </button>
          ))}
        </div>

        {/* Interactive Split Showcase */}
        {filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Selector List (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              {filteredProjects.map((project, idx) => {
                const isActive = project.title === activeProject?.title;
                const tags = project.tags.split(',').map((t) => t.trim()).filter(Boolean);

                return (
                  <button
                    key={project.title}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#1c1f27]/90 border-[#f59e0b]/80 shadow-[0_0_28px_rgba(245,158,11,0.16)]'
                        : 'bg-[#16181f]/70 border-white/10 hover:border-[#fb923c]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider mb-2">
                      <span className={isActive ? 'text-[#fbbf24] font-bold' : 'text-[#fb923c]'}>
                        PRJ-0{idx + 1} // {project.role}
                      </span>
                      <span className="text-[#34d399] px-2 py-0.5 rounded bg-[#34d399]/10 border border-[#34d399]/30 text-[9.5px]">
                        {project.status || 'VERIFIED'}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold uppercase text-white tracking-tight mb-1">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#9ca3af] line-clamp-1 mb-3">
                      {project.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9.5px] px-2 py-0.5 rounded bg-[#0c0d10] border border-white/10 text-[#cbd5e1] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Architecture Detail Panel (7 cols) */}
            {activeProject && (
              <div className="lg:col-span-7 silicon-panel p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[#fbbf24] uppercase tracking-wider">
                    <Cpu className="w-4 h-4" />
                    <span>Project Architecture Specification</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#34d399] px-2.5 py-1 rounded-md bg-[#34d399]/10 border border-[#34d399]/30 uppercase">
                    {activeProject.status || 'VERIFIED'}
                  </span>
                </div>

                {activeProject.img ? (
                  <div className="w-full h-56 sm:h-64 overflow-hidden rounded-xl mb-6 border border-white/10 bg-[#0e1015]">
                    <img
                      src={activeProject.img}
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full py-8 px-6 rounded-xl mb-6 border border-white/10 bg-[#0e1015]/90 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#1c1f27] border border-[#f59e0b]/50 flex items-center justify-center text-[#fbbf24]">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] text-[#fb923c] uppercase tracking-widest">
                          Hardware / System Blueprint
                        </div>
                        <div className="text-sm font-semibold text-white">
                          {activeProject.subtitle}
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block font-mono text-[10px] text-[#9ca3af] uppercase tracking-widest">
                      RTL / SYSTEM
                    </span>
                  </div>
                )}

                <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight mb-2">
                  {activeProject.title}
                </h3>
                <div className="font-mono text-xs text-[#fb923c] mb-4">
                  {activeProject.subtitle}
                </div>

                <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed mb-6">
                  {activeProject.desc}
                </p>

                <div className="mb-6">
                  <div className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-widest mb-2.5">
                    Technologies &amp; Domain Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#fb923c]/30 bg-[#1c1f27]/60 text-[#e2e8f0] font-mono text-[11px] px-3 py-1 rounded-md uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="font-mono text-xs text-[#9ca3af]">
                    ROLE: <span className="text-white font-semibold">{activeProject.role}</span>
                  </div>

                  {activeProject.link && activeProject.link !== '#' && sanitizeUrl(activeProject.link) !== '#' ? (
                    <a
                      href={sanitizeUrl(activeProject.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold py-2 px-4 text-xs min-h-[38px]"
                    >
                      <span>View Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[#9ca3af] uppercase tracking-wider">
                      Internal Lab / Prototype Build
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
