import React from 'react';
import type { ResumeData } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { Download, Eye, FileText } from 'lucide-react';
import { sanitizeUrl } from '../utils/security';

interface ResumeProps {
  data: ResumeData;
  onViewViewer: () => void;
}

export const Resume: React.FC<ResumeProps> = ({ data, onViewViewer }) => {
  const resumeUrl = sanitizeUrl(data.file, { allowBlob: true, fallback: '/resume.pdf' });

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = data.fname || 'VIJAYARAGAVAA_V_VLSI_RTL_RESUME.PDF';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="resume">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="11"
          label="ENGINEERING DOSSIER"
          title="CURRICULUM VITAE"
          meta="PDF PREVIEW & DIRECT DOWNLOAD"
        />

        <div className="silicon-panel p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Details & Actions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="w-14 h-14 border border-[#f59e0b]/60 rounded-xl flex items-center justify-center text-[#fbbf24] bg-[#1c1f27] mb-5">
              <FileText className="w-7 h-7" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-2">
              Official Engineering Resume
            </h3>

            <div className="font-mono text-xs text-[#fb923c] font-semibold tracking-wider mb-4 break-all">
              {data.fname || 'VIJAYARAGAVAA_V_VLSI_RTL_RESUME.PDF'}
            </div>

            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-7">
              {data.desc ||
                'Comprehensive technical breakdown covering RTL architecture, SystemVerilog verification testbenches, FPGA syntheses, and academic honors.'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button onClick={handleDownload} className="btn-gold">
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button onClick={onViewViewer} className="btn-outline">
                <Eye className="w-4 h-4" />
                <span>Full-Screen PDF Viewer</span>
              </button>
            </div>
          </div>

          {/* Right: Inline PDF Preview (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#0e1015] shadow-[0_14px_40px_rgba(0,0,0,0.7)]">
              <div className="px-4 py-2.5 bg-[#16181f] border-b border-white/10 flex items-center justify-between font-mono text-[10.5px] text-[#9ca3af]">
                <span className="text-[#fbbf24]">INLINE PDF PREVIEW</span>
                <span>{data.fname || 'resume.pdf'}</span>
              </div>
              <iframe
                src={`${resumeUrl}#toolbar=0&navpanes=0`}
                title="Resume PDF Preview"
                className="w-full h-[360px] sm:h-[440px] bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
