import React, { useState } from 'react';
import type { GalleryItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { ZoomIn } from 'lucide-react';

interface GalleryProps {
  gallery: GalleryItem[];
  onOpenLightbox: (item: GalleryItem) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ gallery, onOpenLightbox }) => {
  const [filter, setFilter] = useState('ALL');

  const visibleGallery = gallery.filter((g) => !g.hide);
  const categories = ['ALL', ...Array.from(new Set(visibleGallery.map((g) => g.cat).filter(Boolean)))];

  const filteredGallery =
    filter === 'ALL' ? visibleGallery : visibleGallery.filter((g) => g.cat === filter);

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="gallery">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="09"
          label="U9 // DEBUG UNIT"
          title="LAB & HARDWARE GALLERY"
          meta="FPGA BOARDS, PROTOTYPES & BENCH LOGS"
        />

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-7">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as string)}
                className={`font-mono text-[11px] px-3.5 py-1.5 rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0c0d10] font-bold'
                    : 'bg-[#16181f]/80 text-[#9ca3af] border border-white/10 hover:border-[#fb923c]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredGallery.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onOpenLightbox(item)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#0e1015] cursor-pointer hover:border-[#f59e0b]/70 hover:shadow-[0_12px_36px_rgba(0,0,0,0.75)] transition-all"
            >
              <img
                src={item.img}
                alt={item.cap}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#0c0d10]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#f59e0b]/20 border border-[#fbbf24] flex items-center justify-center text-[#fbbf24]">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-[#0c0d10]/90 backdrop-blur-md px-3.5 py-2.5 border-t border-white/10 font-mono text-[11px] text-[#f1f5f9] tracking-wide flex justify-between items-center">
                <span className="truncate">{item.cap}</span>
                {item.cat && (
                  <span className="text-[#fbbf24] text-[10px] ml-2 shrink-0 uppercase">
                    {item.cat}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
