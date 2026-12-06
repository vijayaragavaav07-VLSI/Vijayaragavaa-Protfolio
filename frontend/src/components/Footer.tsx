import React from 'react';
import { Lock } from 'lucide-react';

interface FooterProps {
  name1: string;
  name2: string;
  onAdminClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ name1, name2, onAdminClick }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-7 bg-[#0c0d10]">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#9ca3af] uppercase tracking-wider">
        <div className="text-center sm:text-left text-[11px]">
          © {currentYear} {name1} {name2} // FROM RTL ARCHITECTURE TO SILICON INNOVATION
        </div>

        <div>
          <button
            onClick={onAdminClick}
            className="inline-flex items-center gap-1.5 opacity-65 hover:opacity-100 hover:text-[#fbbf24] transition-all py-1.5 px-3 rounded-lg border border-transparent hover:border-white/10 text-[10.5px] cursor-pointer"
            title="Admin CMS portal"
          >
            <Lock className="w-3 h-3" />
            <span>Admin Access</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
