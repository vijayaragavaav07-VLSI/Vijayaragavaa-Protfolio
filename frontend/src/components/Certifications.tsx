import React from 'react';
import type { Certification } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, BadgeCheck } from 'lucide-react';
import { sanitizeUrl } from '../utils/security';

interface CertificationsProps {
  certs: Certification[];
}

export const Certifications: React.FC<CertificationsProps> = ({ certs }) => {
  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="certificates">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="06"
          label="U6 // ROM BLOCK"
          title="CERTIFICATIONS"
          meta="VERIFIED HARDWARE & VLSI CREDENTIALS"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.filter((c) => !c.hide).map((cert) => (
            <div
              key={cert.cid || cert.title}
              className="silicon-panel p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center font-mono text-[11px] text-[#fbbf24] uppercase tracking-wider mb-4 pb-3 border-b border-white/10">
                  <span className="font-semibold flex items-center gap-1.5">
                    <BadgeCheck className="w-4 h-4 text-[#fb923c]" />
                    {cert.org}
                  </span>
                  <span className="text-[#9ca3af] text-[10px]">{cert.cid}</span>
                </div>

                <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-2.5 leading-snug">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed mb-5">
                  {cert.desc}
                </p>
              </div>

              <div className="flex justify-between items-center pt-3.5 border-t border-white/10 font-mono text-xs text-[#9ca3af]">
                <span className="text-[11px]">ISSUED: {cert.year}</span>
                {cert.link && cert.link !== '#' && sanitizeUrl(cert.link) !== '#' ? (
                  <a
                    href={sanitizeUrl(cert.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#fb923c] hover:text-[#fbbf24] flex items-center gap-1 font-semibold uppercase tracking-wider text-[11px] transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[10px] text-[#34d399] uppercase">Verified</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
