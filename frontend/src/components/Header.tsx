import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, Terminal, Download, Play, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  name1: string;
  name2: string;
  onNavigate: (sectionId: string) => void;
  onToggleTerminal?: () => void;
  onViewResume?: () => void;
  isLightMode?: boolean;
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  onToggleTerminal,
  onViewResume,
  isLightMode = false,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'hackathons', label: 'Hackathons' },
      { id: 'achievements', label: 'Awards' },
      { id: 'certificates', label: 'Certs' },
      { id: 'education', label: 'Education' },
      { id: 'experience', label: 'Experience' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'contact', label: 'Contact' },
      { id: 'resume', label: 'Resume' },
    ],
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 120;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const sectionId = navLinks[i].id;
        const el = document.getElementById(sectionId);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0c0d10]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Signature Brand + Tour Pill */}
        <div className="flex items-center gap-3.5 shrink-0">
          <button
            onClick={() => handleNavClick('home')}
            className="cursor-pointer group select-none text-left flex flex-col"
            aria-label="Go to top"
          >
            <span className="font-signature text-2xl sm:text-[26px] font-bold text-white leading-none tracking-wide group-hover:text-[#fbbf24] transition-colors">
              Vijayaragavaa V
            </span>
            <span className="h-[2px] w-full bg-gradient-to-r from-[#f59e0b] via-[#fb923c] to-transparent rounded-full mt-0.5 opacity-80" />
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className="inline-flex items-center gap-1.5 font-sans font-bold text-xs px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ea580c] text-[#0c0d10] shadow-[0_4px_16px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all cursor-pointer"
            title="Explore Portfolio Tour"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Tour</span>
          </button>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden 2xl:flex items-center gap-0.5 mx-auto" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`font-mono text-[11px] tracking-wider uppercase px-2.5 py-1.5 rounded-lg transition-all relative cursor-pointer ${
                  isActive
                    ? 'text-[#fbbf24] font-semibold bg-[#f59e0b]/10'
                    : 'text-[#9ca3af] hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-gradient-to-r from-[#f59e0b] to-[#fb923c] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {onViewResume ? (
            <button
              onClick={onViewResume}
              className="hidden sm:inline-flex items-center gap-1.5 font-sans font-semibold text-xs px-3.5 py-1.5 border border-white/10 text-[#e5e7eb] rounded-full bg-white/5 hover:border-[#f59e0b]/50 hover:text-[#fbbf24] transition-all h-9 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Resume</span>
            </button>
          ) : (
            <button
              onClick={() => handleNavClick('resume')}
              className="hidden sm:inline-flex items-center gap-1.5 font-sans font-semibold text-xs px-3.5 py-1.5 border border-white/10 text-[#e5e7eb] rounded-full bg-white/5 hover:border-[#f59e0b]/50 hover:text-[#fbbf24] transition-all h-9 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Resume</span>
            </button>
          )}

          {onToggleTerminal && (
            <button
              onClick={onToggleTerminal}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[11px] uppercase tracking-wider px-3 py-1.5 border border-[#f59e0b]/35 text-[#fbbf24] rounded-full bg-[#f59e0b]/10 hover:bg-[#f59e0b]/20 transition-all h-9 cursor-pointer"
              title="Open Portfolio Terminal (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Shell</span>
            </button>
          )}

          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-2 text-[#e5e7eb] hover:text-[#fbbf24] border border-white/10 rounded-full bg-white/5 hover:border-[#f59e0b]/50 transition-colors h-9 w-9 flex items-center justify-center cursor-pointer"
              aria-label="Toggle color theme"
              title={isLightMode ? 'Switch to Dark Studio Theme' : 'Switch to Light Theme'}
            >
              {isLightMode ? <Sun className="w-4 h-4 text-[#f59e0b]" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          {/* Mobile / Tablet Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="2xl:hidden p-2 text-[#fbbf24] border border-white/10 rounded-full bg-[#16181f] hover:border-[#f59e0b]/60 transition-colors h-9 w-9 flex items-center justify-center cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="2xl:hidden bg-[#0c0d10]/96 border-b border-white/10 px-4 py-4 backdrop-blur-xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left font-mono text-xs px-3 py-2 rounded-lg uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#f59e0b]/15 text-[#fbbf24] font-bold border border-[#f59e0b]/40'
                      : 'text-[#9ca3af] hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
