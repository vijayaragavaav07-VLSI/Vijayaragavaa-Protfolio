import React, { useEffect, useState } from 'react';
import type { HomeData } from '../types/portfolio';
import {
  ArrowRight,
  Code2,
  Cpu,
  Activity,
  Grid,
  Wrench,
  Layers,
} from 'lucide-react';
import vlsiWorkspaceImg from '../assets/vlsi_workspace.jpg';

interface HeroProps {
  data: HomeData;
  resumeFile?: string;
  resumeFilename?: string;
  onNavigate: (sectionId: string) => void;
  onViewResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  data,
  resumeFile,
  resumeFilename,
  onNavigate,
  onViewResume,
}) => {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleResumeAction = () => {
    if (onViewResume) {
      onViewResume();
      return;
    }
    const link = document.createElement('a');
    link.href = resumeFile || '/resume.pdf';
    link.download = resumeFilename || 'VIJAYARAGAVAA_V_VLSI_RTL_RESUME.PDF';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const heroPills = [
    { label: 'Verilog', icon: <Cpu className="w-3.5 h-3.5 text-[#f59e0b]" /> },
    { label: 'SystemVerilog', icon: <Layers className="w-3.5 h-3.5 text-[#fb923c]" /> },
    { label: 'FPGA', icon: <Activity className="w-3.5 h-3.5 text-[#fbbf24]" /> },
    { label: 'Digital Design', icon: <Grid className="w-3.5 h-3.5 text-[#f59e0b]" /> },
    { label: 'EDA Tools', icon: <Wrench className="w-3.5 h-3.5 text-[#fb923c]" /> },
  ];

  return (
    <section
      className="pt-24 md:pt-28 pb-12 md:pb-16 relative overflow-hidden bg-[#121316] min-h-[660px] lg:min-h-[780px] flex items-center"
      id="home"
    >
      {/* Desktop Full-Width Seamless Studio Backdrop (left 35% is clean wall, right 65% is desk) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none select-none">
        <img
          src={vlsiWorkspaceImg}
          alt="VLSI hardware engineering desk workspace with Verilog monitor, warm desk lamp, and VLSI books"
          className="w-full h-full object-cover object-right brightness-115 contrast-[1.06] saturate-[1.08]"
        />
        {/* Gentle left-edge blend only behind the hero text so the lamp, books & monitor stay 100% bright */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,13,16,0.92) 0%, rgba(12,13,16,0.72) 24%, rgba(12,13,16,0.2) 40%, transparent 52%)',
          }}
        />
        {/* Subtle bottom blend into next section */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0d10] to-transparent" />
      </div>

      {/* Warm ambient studio glow behind left hero copy */}
      <div className="absolute top-20 left-[8%] w-[360px] h-[360px] bg-[#f59e0b]/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 45% (5-6 cols): Hero Copy & Interactive Controls */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start">
            {/* Live Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 border border-white/10 bg-[#16181f]/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-[#e5e7eb] mb-6 shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              <span className="flex items-center gap-2 font-medium text-white">
                <span className="w-2 h-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399] animate-pulse" />
                Open to work
              </span>
              <span className="text-white/25">•</span>
              <span className="text-[#cbd5e1]">VLSI Engineer</span>
              <span className="text-white/25">•</span>
              <span className="text-[#cbd5e1]">Based in India</span>
              {istTime && (
                <>
                  <span className="hidden sm:inline text-white/25">•</span>
                  <span className="hidden sm:inline font-mono text-[11px] text-[#fbbf24]">
                    {istTime}
                  </span>
                </>
              )}
            </div>

            {/* Main Display Heading */}
            <h1
              className="font-extrabold tracking-tight text-white leading-[1.06] mb-4"
              style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.85rem)' }}
            >
              Hi, I&apos;m
              <br />
              <span>Vijayaragavaa V</span>
              <span className="text-[#f59e0b]">.</span>
            </h1>

            {/* Subtitle */}
            <p
              className="font-medium text-[#e5e7eb] leading-snug mb-5 max-w-xl"
              style={{ fontSize: 'clamp(1.05rem, 1.45vw, 1.3rem)' }}
            >
              VLSI Student <span className="text-white/30">|</span> Hardware Design Enthusiast
              <br className="hidden sm:inline" /> &amp; Future Semiconductor Engineer.
            </p>

            {/* Left Amber Accent Bio */}
            <div className="border-l-2 border-[#f59e0b] pl-4 sm:pl-5 py-0.5 mb-7 max-w-xl">
              <p
                className="text-[#cbd5e1] leading-relaxed"
                style={{ fontSize: 'clamp(0.875rem, 0.95vw, 0.975rem)' }}
              >
                {data.desc ||
                  'I design digital systems, explore VLSI technologies, and build innovative solutions with Verilog, SystemVerilog and modern EDA tools.'}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3.5 items-center mb-8">
              <button
                onClick={() => onNavigate('projects')}
                className="btn-gold text-[13px] px-6 py-3"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleResumeAction}
                className="btn-outline text-[13px] px-6 py-3"
              >
                <Code2 className="w-4 h-4 text-[#f59e0b]" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Bottom Technology Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {heroPills.map((pill, idx) => (
                <React.Fragment key={pill.label}>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16181f]/90 border border-white/10 text-xs font-medium text-[#e5e7eb] hover:border-[#f59e0b]/50 hover:text-[#fbbf24] transition-colors">
                    {pill.icon}
                    <span>{pill.label}</span>
                  </span>
                  {idx < heroPills.length - 1 && (
                    <span className="hidden sm:inline text-[#f59e0b] text-xs">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Mobile / Tablet Stacked Workspace Visual (borderless blend) */}
          <div className="lg:hidden mt-4 relative -mx-4 sm:mx-0">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={vlsiWorkspaceImg}
                alt="VLSI hardware engineering desk workspace"
                className="w-full h-full object-cover object-right brightness-110 contrast-[1.06] saturate-[1.06]"
              />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0c0d10] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0c0d10] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
