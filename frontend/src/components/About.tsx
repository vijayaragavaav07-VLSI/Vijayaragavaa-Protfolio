import React from 'react';
import type { AboutData } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { Cpu, ShieldCheck, Zap, Layers, Target } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.jpg';

interface AboutProps {
  data: AboutData;
  photo?: string;
}

export const About: React.FC<AboutProps> = ({ data, photo }) => {
  const avatarSrc = photo || data.profile_icon_url || profilePhoto;
  const bioParagraphs = data.bio.split('\n').filter(Boolean);

  const profileSpecs = [
    { label: 'Institution', val: data.inst || 'RMK College of Eng. & Tech' },
    { label: 'Specialization', val: data.spec || 'EE - VLSI (Design & Technology)' },
    { label: 'Primary Focus', val: data.focus || 'Front-End Digital Design' },
    { label: 'Target Hardware', val: data.hw || 'FPGA • ASIC • SoC' },
  ];

  const technicalInterests = [
    {
      label: 'RTL DESIGN',
      sub: 'Verilog & SystemVerilog',
      icon: <Cpu className="w-4 h-4 text-[#fb923c]" />,
    },
    {
      label: 'FPGA DESIGN',
      sub: 'Synthesis & Bitstream',
      icon: <Zap className="w-4 h-4 text-[#fbbf24]" />,
    },
    {
      label: 'ASIC DESIGN',
      sub: 'Digital Hardware Flow',
      icon: <Layers className="w-4 h-4 text-[#f59e0b]" />,
    },
    {
      label: 'DESIGN VERIFICATION',
      sub: 'Self-Checking Testbenches',
      icon: <ShieldCheck className="w-4 h-4 text-[#34d399]" />,
    },
  ];

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="about">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="01"
          label="ENGINEERING DOSSIER"
          title="ABOUT ME"
          meta={`DISCIPLINE: ${data.disc || 'ELECTRONICS & COMMUNICATION (VLSI SPECIALIZATION)'}`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Profile Card (5 cols) */}
          <div className="lg:col-span-5 silicon-panel p-6 sm:p-8 flex flex-col">
            {/* TOP: Profile Photograph (375px desktop) + Name & Subtitle */}
            <div>
              <div className="w-full h-72 sm:h-80 lg:h-[375px] rounded-2xl overflow-hidden border border-[#f59e0b]/45 bg-[#14161b] shadow-[0_14px_36px_rgba(0,0,0,0.55)] mb-5">
                <img
                  src={avatarSrc}
                  alt="VIJAYARAGAVAA V"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>

              <div className="mb-4">
                <h3
                  className="font-bold uppercase tracking-tight text-white"
                  style={{ fontSize: 'clamp(1.25rem, 1.8vw, 1.55rem)' }}
                >
                  {data.name || 'VIJAYARAGAVAA V'}
                </h3>
                <p className="font-mono text-xs sm:text-[13px] text-[#fb923c] tracking-wide mt-1">
                  {data.role || 'Aspiring RTL Design & Verification Engineer'}
                </p>
              </div>
            </div>

            {/* LOWER: Complete 2 × 2 Academic Grid */}
            <div className="mt-auto pt-6 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profileSpecs.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0e1015]/95 border border-white/10 hover:border-[#f59e0b]/40 rounded-xl p-3.5 flex flex-col justify-between transition-colors"
                >
                  <div className="font-mono text-[10px] text-[#9ca3af] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]/80 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <div className="font-mono text-xs sm:text-[12.5px] font-semibold text-white leading-snug break-words">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>

            {/* BOTTOM: Horizontal Divider + Internship Availability */}
            <div className="pt-5 border-t border-white/10 flex items-center justify-between font-mono text-xs">
              <span className="text-[#34d399] flex items-center gap-2 font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
                {data.status || 'AVAILABLE FOR INTERNSHIPS'}
              </span>
              <span className="text-[#9ca3af] text-[10.5px] tracking-wider">STATUS: VERIFIED</span>
            </div>
          </div>

          {/* Right Column: Engineering Philosophy, Career Objective & VLSI Profile Cards (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="silicon-panel p-6 sm:p-8">
              <div className="font-mono text-[11px] font-semibold text-[#fb923c] uppercase tracking-[0.2em] mb-2">
                {data.ptitle || 'SILICON ENGINEERING PHILOSOPHY'}
              </div>
              <h3
                className="font-bold text-white tracking-tight mb-5 leading-snug"
                style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)' }}
              >
                Translating Algorithmic Logic into Deterministic Silicon
              </h3>

              <div
                className="space-y-3.5 text-[#cbd5e1] leading-relaxed mb-7"
                style={{ fontSize: 'clamp(0.875rem, 0.95vw, 0.975rem)' }}
              >
                {bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Career Objective Card */}
              <div className="bg-[#0e1015]/95 border-l-2 border-[#f59e0b] rounded-r-xl p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#fbbf24] uppercase tracking-wider mb-1.5">
                  <Target className="w-4 h-4" />
                  <span>CAREER OBJECTIVE</span>
                </div>
                <p
                  className="text-[#cbd5e1] leading-relaxed"
                  style={{ fontSize: 'clamp(0.825rem, 0.9vw, 0.925rem)' }}
                >
                  Seeking RTL Design, Design Verification, and FPGA Hardware Engineering opportunities where verification-first architecture, clean timing closure, and deterministic digital systems drive next-generation silicon products.
                </p>
              </div>
            </div>

            {/* VLSI Engineering Profile Cards */}
            <div className="silicon-panel p-6 sm:p-8">
              <div className="font-mono text-[11px] font-semibold text-[#fbbf24] uppercase tracking-[0.2em] mb-4">
                VLSI ENGINEERING PROFILE
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {technicalInterests.map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#0e1015]/95 border border-white/10 rounded-xl p-4 hover:border-[#f59e0b]/45 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-1">
                      {item.icon}
                      <span className="text-sm font-bold text-white uppercase tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-mono text-[11.5px] text-[#9ca3af]">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
