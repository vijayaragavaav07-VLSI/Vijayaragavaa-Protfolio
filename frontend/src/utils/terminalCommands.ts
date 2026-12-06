import type { PortfolioData } from '../types/portfolio';

export type TerminalLineColor = 'cyan' | 'green' | 'blue' | 'yellow' | 'white' | 'muted' | 'gold';

export interface TerminalLine {
  text: string;
  color?: TerminalLineColor;
}

export interface CommandResult {
  lines: TerminalLine[];
  clear?: boolean;
  triggerMatrix?: boolean;
  openUrl?: string;
  scrollToSection?: string;
  downloadResume?: boolean;
}

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'experience',
  'education',
  'certificates',
  'contact',
  'resume',
  'github',
  'linkedin',
  'clear',
  'date',
  'sudo hire',
  'matrix',
  'neofetch',
] as const;

export const QUICK_SHORTCUTS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'neofetch',
  'sudo hire',
  'matrix',
  'resume',
];

function getClosestCommand(input: string): string | null {
  const clean = input.trim().toLowerCase();
  if (!clean) return null;
  const prefixMatch = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(clean));
  if (prefixMatch) return prefixMatch;

  // Simple character overlap similarity
  let best: string | null = null;
  let bestScore = 0;
  for (const cmd of AVAILABLE_COMMANDS) {
    let score = 0;
    for (const ch of clean) {
      if (cmd.includes(ch)) score++;
    }
    if (score > bestScore && score >= Math.ceil(clean.length * 0.6)) {
      bestScore = score;
      best = cmd;
    }
  }
  return best;
}

export function autocompleteCommand(input: string): string | null {
  const clean = input.trim().toLowerCase();
  if (!clean) return null;
  const matches = AVAILABLE_COMMANDS.filter((cmd) => cmd.startsWith(clean));
  return matches.length > 0 ? matches[0] : null;
}

export function executeTerminalCommand(rawInput: string, data: PortfolioData): CommandResult {
  const cmd = rawInput.trim().toLowerCase();

  if (!cmd) {
    return { lines: [] };
  }

  switch (cmd) {
    case 'help':
      return {
        lines: [
          { text: 'AVAILABLE PORTFOLIO COMMANDS:', color: 'gold' },
          { text: '  whoami        — Engineer identity & VLSI focus', color: 'cyan' },
          { text: '  skills        — RTL, FPGA, Verification & EDA matrix', color: 'cyan' },
          { text: '  projects      — Hardware & embedded system builds', color: 'cyan' },
          { text: '  experience    — Lab & RTL engineering work', color: 'cyan' },
          { text: '  education     — Academic record & coursework', color: 'cyan' },
          { text: '  certificates  — Verified VLSI & FPGA credentials', color: 'cyan' },
          { text: '  contact       — Email, LinkedIn & GitHub channels', color: 'cyan' },
          { text: '  resume        — Download / jump to CV PDF', color: 'cyan' },
          { text: '  github        — Open GitHub profile', color: 'blue' },
          { text: '  linkedin      — Open LinkedIn profile', color: 'blue' },
          { text: '  neofetch      — Silicon engineering system profile', color: 'green' },
          { text: '  sudo hire     — Initiate priority hiring protocol', color: 'yellow' },
          { text: '  matrix        — Toggle RTL silicon matrix rain', color: 'green' },
          { text: '  date          — Current system timestamp', color: 'muted' },
          { text: '  clear         — Clear terminal buffer', color: 'muted' },
        ],
      };

    case 'whoami':
      return {
        lines: [
          { text: `${data.about.name} // ${data.about.role}`, color: 'gold' },
          { text: `Institution : ${data.about.inst}`, color: 'cyan' },
          { text: `Focus       : ${data.about.focus}`, color: 'blue' },
          { text: `Target HW   : ${data.about.hw}`, color: 'green' },
          { text: `Status      : ${data.about.status}`, color: 'yellow' },
        ],
      };

    case 'skills':
      return {
        lines: [
          { text: 'TECHNICAL CAPABILITY MATRIX:', color: 'gold' },
          ...data.skills
            .filter((s) => !s.hide)
            .map((s) => ({
              text: `  [${s.tag}] ${s.name}: ${s.items
                .split('\n')
                .map((l) => l.split('|')[0].trim())
                .filter(Boolean)
                .join(', ')}`,
              color: 'cyan' as const,
            })),
        ],
        scrollToSection: 'skills',
      };

    case 'projects':
      return {
        lines: [
          { text: 'HARDWARE & SYSTEM BUILDS:', color: 'gold' },
          ...data.projects
            .filter((p) => !p.hide)
            .map((p, i) => ({
              text: `  [PRJ-0${i + 1}] ${p.title} (${p.status}) — ${p.tags}`,
              color: 'cyan' as const,
            })),
        ],
        scrollToSection: 'projects',
      };

    case 'experience':
      return {
        lines: [
          { text: 'ENGINEERING EXPERIENCE:', color: 'gold' },
          ...data.experience
            .filter((e) => !e.hide)
            .map((e) => ({
              text: `  • ${e.role} @ ${e.org} (${e.dur})`,
              color: 'green' as const,
            })),
        ],
        scrollToSection: 'experience',
      };

    case 'education':
      return {
        lines: [
          { text: 'ACADEMIC RECORD:', color: 'gold' },
          ...data.education
            .filter((e) => !e.hide)
            .map((e) => ({
              text: `  • ${e.degree} — ${e.inst} (${e.dur}${e.score ? `, ${e.score}` : ''})`,
              color: 'blue' as const,
            })),
        ],
        scrollToSection: 'education',
      };

    case 'certificates':
      return {
        lines: [
          { text: 'VERIFIED CERTIFICATIONS:', color: 'gold' },
          ...data.certs
            .filter((c) => !c.hide)
            .map((c) => ({
              text: `  [${c.year}] ${c.title} — ${c.org} (${c.cid})`,
              color: 'cyan' as const,
            })),
        ],
        scrollToSection: 'certificates',
      };

    case 'contact':
      return {
        lines: [
          { text: 'COMMUNICATION CHANNELS:', color: 'gold' },
          { text: `  Email    : ${data.contact.email}`, color: 'cyan' },
          { text: `  LinkedIn : ${data.contact.linkedin}`, color: 'blue' },
          { text: `  GitHub   : ${data.contact.github}`, color: 'green' },
        ],
        scrollToSection: 'contact',
      };

    case 'resume':
      return {
        lines: [
          { text: `Preparing ${data.resume.fname}...`, color: 'gold' },
          { text: 'Navigating to Resume & initiating PDF download.', color: 'green' },
        ],
        scrollToSection: 'resume',
        downloadResume: true,
      };

    case 'github':
      return {
        lines: [
          { text: `Opening GitHub: ${data.contact.github}`, color: 'green' },
        ],
        openUrl: data.contact.github,
      };

    case 'linkedin':
      return {
        lines: [
          { text: `Opening LinkedIn: ${data.contact.linkedin}`, color: 'blue' },
        ],
        openUrl: data.contact.linkedin,
      };

    case 'clear':
      return { lines: [], clear: true };

    case 'date':
      return {
        lines: [{ text: new Date().toString(), color: 'cyan' }],
      };

    case 'sudo hire':
      return {
        lines: [
          { text: '[sudo] password for recruiter: ********', color: 'muted' },
          { text: 'ACCESS GRANTED // PRIORITY RTL CANDIDATE UNLOCKED', color: 'gold' },
          { text: '  Candidate : VIJAYARAGAVAA V', color: 'green' },
          { text: '  Role      : RTL Design & Verification Engineer', color: 'cyan' },
          { text: '  Readiness : Verilog / SystemVerilog / Xilinx Vivado / FPGA', color: 'blue' },
          { text: `  Dispatch  : ${data.contact.email}`, color: 'yellow' },
          { text: '  Status    : Ready for technical interview & silicon tape-out!', color: 'green' },
        ],
        scrollToSection: 'contact',
      };

    case 'matrix':
      return {
        lines: [
          { text: 'Entering RTL Silicon Matrix Stream... (click anywhere in matrix or run clear to exit)', color: 'green' },
        ],
        triggerMatrix: true,
      };

    case 'neofetch':
      return {
        lines: [
          { text: '       __      __   vv@lab', color: 'gold' },
          { text: '       \\ \\    / /   -------------------', color: 'gold' },
          { text: '        \\ \\  / /    OS      : SiliconOS 24.04 LTS', color: 'cyan' },
          { text: '         \\ \\/ /     Host    : VV-RTL-X1 Die Floorplan', color: 'cyan' },
          { text: '          \\__/      Kernel  : Verilog-2001 / SystemVerilog', color: 'blue' },
          { text: '                    EDA     : Xilinx Vivado ML, ModelSim', color: 'blue' },
          { text: '                    Target  : Artix-7 FPGA / ASIC Flow', color: 'green' },
          { text: `                    Uptime  : ${data.education[0]?.dur || 'Final Year ECE'}`, color: 'yellow' },
        ],
      };

    default: {
      const suggestion = getClosestCommand(cmd);
      return {
        lines: [
          { text: `bash: ${rawInput.trim()}: command not found`, color: 'yellow' },
          ...(suggestion
            ? [{ text: `Did you mean '${suggestion}'? Type 'help' for all commands.`, color: 'muted' as const }]
            : [{ text: `Type 'help' to see available commands.`, color: 'muted' as const }]),
        ],
      };
    }
  }
}
