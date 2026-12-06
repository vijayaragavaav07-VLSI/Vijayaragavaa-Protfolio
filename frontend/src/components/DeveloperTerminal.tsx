import React, { useEffect, useRef, useState } from 'react';
import type { PortfolioData } from '../types/portfolio';
import {
  autocompleteCommand,
  executeTerminalCommand,
  QUICK_SHORTCUTS,
  type TerminalLine,
  type TerminalLineColor,
} from '../utils/terminalCommands';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';

interface DeveloperTerminalProps {
  data: PortfolioData;
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: (sectionId: string) => void;
}

const COLOR_CLASS: Record<TerminalLineColor, string> = {
  cyan: 'text-[#fb923c]',
  green: 'text-[#34d399]',
  blue: 'text-[#fb923c]',
  yellow: 'text-[#fbbf24]',
  gold: 'text-[#fbbf24]',
  white: 'text-[#f1f5f9]',
  muted: 'text-[#9ca3af]',
};

const BOOT_TEXT = 'Portfolio shell. Type help to see commands, or tap one below.';

export const DeveloperTerminal: React.FC<DeveloperTerminalProps> = ({
  data,
  isOpen,
  onToggle,
  onNavigate,
}) => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [booted, setBooted] = useState(false);
  const [typedWelcome, setTypedWelcome] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement>(null);

  // First-time boot typing animation
  useEffect(() => {
    if (!isOpen || booted) return;
    let idx = 0;
    const timer = setInterval(() => {
      idx++;
      setTypedWelcome(BOOT_TEXT.slice(0, idx));
      if (idx >= BOOT_TEXT.length) {
        clearInterval(timer);
        setBooted(true);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [isOpen, booted]);

  // Auto-scroll to latest output
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines, typedWelcome, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !matrixActive) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, matrixActive]);

  // Matrix Easter egg animation
  useEffect(() => {
    if (!matrixActive || !isOpen) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth || 460;
    canvas.height = canvas.offsetHeight || 280;

    const chars = '01VERILOGSVRTLFPGAASICVV';
    const fontSize = 13;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () => 1);

    const draw = () => {
      ctx.fillStyle = 'rgba(3, 7, 18, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = i % 5 === 0 ? '#fbbf24' : i % 2 === 0 ? '#34d399' : '#fb923c';
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 45);
    return () => clearInterval(interval);
  }, [matrixActive, isOpen]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const promptEcho: TerminalLine = {
      text: `vv@lab:~/portfolio$ ${trimmed}`,
      color: 'white',
    };

    const result = executeTerminalCommand(trimmed, data);

    if (result.clear) {
      setLines([]);
      setMatrixActive(false);
    } else {
      setLines((prev) => [...prev, promptEcho, ...result.lines]);
    }

    if (trimmed) {
      setCmdHistory((prev) => [trimmed, ...prev]);
    }
    setHistoryIndex(-1);
    setInput('');

    if (result.triggerMatrix) {
      setMatrixActive(true);
    }
    if (result.openUrl) {
      window.open(result.openUrl, '_blank', 'noopener,noreferrer');
    }
    if (result.scrollToSection) {
      setTimeout(() => onNavigate(result.scrollToSection!), 250);
    }
    if (result.downloadResume) {
      const link = document.createElement('a');
      link.href = data.resume.file || '/resume.pdf';
      link.download = data.resume.fname || 'VIJAYARAGAVAA_V_VLSI_RTL_RESUME.PDF';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = autocompleteCommand(input);
      if (match) setInput(match);
    }
  };

  return (
    <>
      {/* Floating Terminal Trigger Button */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#070f1f]/90 backdrop-blur-xl border border-[#fb923c]/45 hover:border-[#fbbf24]/70 text-white shadow-[0_12px_36px_rgba(0,0,0,0.75)] transition-all hover:-translate-y-0.5 cursor-pointer group"
          aria-label="Open Portfolio Developer Terminal"
        >
          <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
          <TerminalIcon className="w-4 h-4 text-[#fb923c] group-hover:text-[#fbbf24] transition-colors" />
          <span className="font-mono text-xs tracking-wider">vv@lab</span>
        </button>
      )}

      {/* Floating Glassmorphic Terminal Window */}
      <div
        className={`fixed z-50 transition-all duration-300 ease-out ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        } ${
          isExpanded
            ? 'bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[680px] h-[75vh] max-h-[620px]'
            : 'bottom-4 left-4 right-4 sm:right-auto sm:left-5 sm:w-[500px] h-[420px] max-h-[75vh]'
        }`}
      >
        <div className="w-full h-full flex flex-col rounded-2xl bg-[#0e1015]/90 backdrop-blur-2xl border border-[#fb923c]/40 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_28px_rgba(251,146,60,0.14)] overflow-hidden">
          {/* macOS-style Window Header */}
          <div className="px-4 py-3 bg-[#16181f]/95 border-b border-white/10 flex items-center justify-between select-none shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={onToggle}
                className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-110 transition-all cursor-pointer"
                aria-label="Close terminal"
                title="Close"
              />
              <button
                onClick={onToggle}
                className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-110 transition-all cursor-pointer"
                aria-label="Minimize terminal"
                title="Minimize"
              />
              <button
                onClick={() => setIsExpanded((v) => !v)}
                className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-110 transition-all cursor-pointer"
                aria-label="Toggle terminal size"
                title="Expand / Restore"
              />
            </div>

            <div className="font-mono text-[11px] text-[#fbbf24] tracking-wider flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#fb923c]" />
              <span>vv@lab: ~/portfolio</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsExpanded((v) => !v)}
                className="p-1 text-[#9ca3af] hover:text-white cursor-pointer"
                aria-label="Resize terminal"
              >
                {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={onToggle}
                className="p-1 text-[#9ca3af] hover:text-white cursor-pointer"
                aria-label="Close terminal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clickable Command Shortcuts Bar */}
          <div className="px-3 py-2 bg-[#060d1d] border-b border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
            {QUICK_SHORTCUTS.map((cmd) => (
              <button
                key={cmd}
                onClick={() => runCommand(cmd)}
                className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-[#1c1f27]/70 border border-[#fb923c]/25 text-[#fb923c] hover:border-[#fbbf24]/60 hover:text-[#fbbf24] whitespace-nowrap transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Area */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed relative cursor-text"
          >
            {matrixActive ? (
              <div
                className="absolute inset-0 cursor-pointer"
                onClick={() => setMatrixActive(false)}
                title="Click to exit Matrix mode"
              >
                <canvas ref={matrixCanvasRef} className="w-full h-full block" />
                <div className="absolute bottom-2 right-3 font-mono text-[10px] text-[#fbbf24] bg-[#0c0d10]/80 px-2 py-0.5 rounded border border-[#fbbf24]/40">
                  Click to exit matrix
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="text-[#34d399]">
                  {typedWelcome}
                  {!booted && <span className="inline-block w-2 h-3.5 bg-[#fb923c] ml-1 animate-cursor align-middle" />}
                </div>

                {lines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre-wrap break-words ${COLOR_CLASS[line.color || 'white']}`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Command Input Prompt */}
          <div className="px-4 py-2.5 bg-[#060d1d] border-t border-white/10 flex items-center gap-2 font-mono text-xs shrink-0">
            <span className="text-[#fbbf24] font-semibold shrink-0">vv@lab:~$</span>
            <div className="relative flex-1 flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (Tab to autocomplete)..."
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[#fb923c] placeholder-[#9ca3af]/45 focus:outline-none font-mono text-xs"
                autoComplete="off"
                spellCheck={false}
              />
              <span className="w-2 h-4 bg-[#fb923c] animate-cursor shrink-0 ml-1" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
