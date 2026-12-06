import React, { useEffect, useState } from 'react';

interface CinematicLoaderProps {
  onComplete?: () => void;
}

export const CinematicLoader: React.FC<CinematicLoaderProps> = ({ onComplete }) => {
  const alreadySeen = typeof window !== 'undefined' && sessionStorage.getItem('vv_intro_seen') === '1';
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>(alreadySeen ? 'done' : 'loading');
  const [progress, setProgress] = useState(alreadySeen ? 100 : 0);

  useEffect(() => {
    if (alreadySeen) {
      onComplete?.();
      return;
    }

    const duration = 3000; // Exactly 3 seconds
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('vv_intro_seen', '1');
        setPhase('exiting');
        setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, 550);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [alreadySeen, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('vv_intro_seen', '1');
    setPhase('exiting');
    setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 350);
  };

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0c0d10] overflow-hidden transition-opacity duration-500 ${
        phase === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading VIJAYARAGAVAA V Silicon Portfolio"
    >
      {/* Subtle warm studio radial ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.16)_0%,rgba(12,13,16,0.96)_70%)] pointer-events-none" />

      {/* Golden PCB circuit traces illuminating outward */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="goldTrace" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ea580c" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Left bus traces */}
        <path
          d="M 520 380 H 320 L 260 320 H 40"
          stroke="url(#goldTrace)"
          strokeWidth="1.5"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />
        <path
          d="M 520 400 H 240 L 180 440 H 0"
          stroke="#d4af37"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />
        <path
          d="M 520 420 H 340 L 280 510 H 60"
          stroke="#b87333"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />

        {/* Right bus traces */}
        <path
          d="M 680 380 H 880 L 940 320 H 1160"
          stroke="url(#goldTrace)"
          strokeWidth="1.5"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />
        <path
          d="M 680 400 H 960 L 1020 440 H 1200"
          stroke="#d4af37"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />
        <path
          d="M 680 420 H 860 L 920 510 H 1140"
          stroke="#b87333"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="600"
          strokeDashoffset={600 - (progress / 100) * 600}
        />

        {/* Vertical clock traces */}
        <path
          d="M 600 310 V 120 L 560 60 V 0"
          stroke="#38bdf8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="400"
          strokeDashoffset={400 - (progress / 100) * 400}
        />
        <path
          d="M 600 490 V 680 L 640 740 V 800"
          stroke="#38bdf8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="400"
          strokeDashoffset={400 - (progress / 100) * 400}
        />
      </svg>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 font-mono text-[11px] uppercase tracking-widest text-[#9ca3af] hover:text-[#fbbf24] border border-white/10 hover:border-[#f59e0b]/50 px-3.5 py-1.5 rounded-full bg-[#16181f]/80 backdrop-blur-md transition-all cursor-pointer z-20"
      >
        Skip Intro →
      </button>

      {/* Center Assembly: Warm Studio Silicon Processor */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center transition-transform duration-700"
          style={{
            transform: `perspective(900px) rotateX(18deg) rotateY(${(progress / 100) * 14 - 7}deg) scale(${0.82 + (progress / 100) * 0.18})`,
          }}
        >
          {/* Outer Amber Package Ring */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#231b14] via-[#15161b] to-[#0c0d10] border border-[#f59e0b]/60 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_50px_rgba(245,158,11,0.22)]" />

          {/* Gold Pin Array (Top, Bottom, Left, Right) */}
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-2.5 rounded-t-xs bg-gradient-to-t from-[#b87333] via-[#d4af37] to-[#f5d061] shadow-[0_0_6px_rgba(212,175,55,0.6)]"
              />
            ))}
          </div>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 flex gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-2.5 rounded-b-xs bg-gradient-to-b from-[#b87333] via-[#d4af37] to-[#f5d061] shadow-[0_0_6px_rgba(212,175,55,0.6)]"
              />
            ))}
          </div>
          <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="w-2.5 h-1.5 rounded-l-xs bg-gradient-to-l from-[#b87333] via-[#d4af37] to-[#f5d061] shadow-[0_0_6px_rgba(212,175,55,0.6)]"
              />
            ))}
          </div>
          <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="w-2.5 h-1.5 rounded-r-xs bg-gradient-to-r from-[#b87333] via-[#d4af37] to-[#f5d061] shadow-[0_0_6px_rgba(212,175,55,0.6)]"
              />
            ))}
          </div>

          {/* Inner Warm Silicon Die */}
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-xl bg-gradient-to-br from-[#2a1f14] via-[#18171c] to-[#0c0d10] border border-[#f59e0b]/50 shadow-[inset_0_0_24px_rgba(245,158,11,0.25)] flex flex-col items-center justify-center overflow-hidden">
            {/* Micro-die grid */}
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(245,208,97,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.3) 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            />

            {/* Stylized V Logo */}
            <div
              className="relative z-10 transition-all duration-500"
              style={{
                opacity: progress > 15 ? 1 : 0,
                transform: `scale(${progress > 15 ? 1 : 0.7})`,
              }}
            >
              <svg className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_0_18px_rgba(245,208,97,0.55)]" viewBox="0 0 80 80" fill="none">
                <defs>
                  <linearGradient id="vLogoGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 18 L40 64 L64 18 H52 L40 44 L28 18 Z"
                  fill="url(#vLogoGrad)"
                  stroke="#f5d061"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="absolute bottom-2 font-mono text-[8px] tracking-[0.25em] text-[#f5d061]/85 uppercase">
              SILICON CORE
            </div>
          </div>
        </div>

        {/* Identity & Tagline */}
        <div
          className="mt-9 text-center px-4 transition-all duration-500"
          style={{
            opacity: progress > 25 ? 1 : 0,
            transform: `translateY(${progress > 25 ? 0 : 10}px)`,
          }}
        >
          <h1 className="text-2xl sm:text-4xl font-bold tracking-[0.16em] text-white uppercase">
            VIJAYARAGAVAA <span className="text-[#f59e0b]">V</span>
          </h1>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.24em] text-[#fb923c] uppercase mt-2">
            FROM RTL ARCHITECTURE TO SILICON INNOVATION.
          </p>
        </div>

        {/* Sophisticated Loading Indicator */}
        <div className="mt-8 w-64 sm:w-80 flex flex-col items-center gap-2.5">
          <div className="w-full h-1.5 rounded-full bg-[#16181f] border border-white/10 overflow-hidden p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#fbbf24] transition-all duration-75 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="w-full flex items-center justify-between font-mono text-[10px] tracking-widest text-[#9ca3af]">
            <span>INITIALIZING DIE FLOORPLAN</span>
            <span className="text-[#fbbf24] font-semibold">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
