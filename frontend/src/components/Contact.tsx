import React, { useState } from "react";
import type { ContactData } from "../types/portfolio";
import { SectionHeader } from "./SectionHeader";
import { Mail, Send, Check, Loader2, MessageSquare } from "lucide-react";
import { supabase } from "../lib/supabase";
import { checkRateLimit, isValidEmail, sanitizeText, sanitizeUrl } from "../utils/security";

interface ContactProps {
  data: ContactData;
}

export const Contact: React.FC<ContactProps> = ({ data }) => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot bot trap
    if (formData.website) {
      setStatus("sent");
      return;
    }

    const cleanName = sanitizeText(formData.name, 80);
    const cleanEmail = sanitizeText(formData.email, 254);
    const cleanSubject = sanitizeText(formData.subject, 120);
    const cleanMessage = sanitizeText(formData.message, 2000);

    if (!cleanName || !cleanEmail || !cleanMessage) return;

    if (!isValidEmail(cleanEmail)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const limit = checkRateLimit("contact_dispatch", 30000);
    if (!limit.allowed) {
      setStatus("error");
      setErrorMsg(`Please wait ${limit.remainingSeconds}s before sending another message.`);
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      const { error } = await db.from("contact_messages").insert([{
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject || null,
        message: cleanMessage,
        is_read: false,
      }]);

      if (error) throw error;

      setStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("Failed to save message, falling back to mailto:", err);
      const sub = encodeURIComponent(cleanSubject || "Portfolio Inquiry");
      const body = encodeURIComponent(
        `${cleanMessage}\n\n— Sent by: ${cleanName} (${cleanEmail})`
      );
      window.location.href = `mailto:${sanitizeText(data.email || "vijayaragavaav@gmail.com", 254)}?subject=${sub}&body=${body}`;
      setStatus("error");
      setErrorMsg("Direct send failed – email client opened as fallback.");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const socialChannels = [
    {
      title: "EMAIL",
      detail: data.email || "vijayaragavaav@gmail.com",
      action: "SEND DISPATCH →",
      link: sanitizeUrl(data.email ? `mailto:${data.email}` : "mailto:vijayaragavaav@gmail.com"),
      icon: <Mail className="w-4 h-4 text-[#fbbf24]" />,
    },
    {
      title: "LINKEDIN",
      detail: "/in/vijayaragavaa-v",
      action: "CONNECT →",
      link: sanitizeUrl(data.linkedin || "https://www.linkedin.com/in/vijayaragavaa-v"),
      icon: (
        <svg className="w-4 h-4 fill-[#fb923c]" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      title: "GITHUB",
      detail: "@vijayaragavaav",
      action: "REPOSITORIES →",
      link: sanitizeUrl(data.github || "https://github.com/vijayaragavaav"),
      icon: (
        <svg className="w-4 h-4 fill-[#fbbf24]" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-14 md:py-20 border-t border-white/10 relative" id="contact">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6">
        <SectionHeader
          num="10"
          label="U10 // COMMUNICATION CORE"
          title="CONTACT"
          meta="RESPONSE WINDOW: 24–48 HRS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#f59e0b]/40 bg-[#16181f] px-3.5 py-1.5 rounded-full text-xs font-mono text-[#fbbf24] tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
                <span>OPEN FOR RTL &amp; VERIFICATION ROLES</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-3">
                {data.cta1} <span className="text-[#fbbf24]">{data.cta2}</span>
              </h3>

              <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-7">
                {data.cdesc || "Available for RTL Design, Verification, and FPGA Hardware Engineering roles and collaborations."}
              </p>

              <div className="space-y-3 font-mono text-xs">
                {socialChannels.map((c) => (
                  <a
                    key={c.title}
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="silicon-panel p-4 flex items-center justify-between group hover:border-[#f59e0b]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#1c1f27] border border-white/10 flex items-center justify-center">
                        {c.icon}
                      </div>
                      <div>
                        <div className="font-bold text-white group-hover:text-[#fbbf24] transition-colors text-xs">
                          {c.title}
                        </div>
                        <div className="text-[#9ca3af] text-[11px]">{c.detail}</div>
                      </div>
                    </div>
                    <span className="text-[#fb923c] text-[10.5px] font-bold group-hover:translate-x-1 transition-transform">
                      {c.action}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 silicon-panel p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs text-[#fbbf24] mb-5 pb-3 border-b border-white/10 uppercase tracking-wider">
              <MessageSquare className="w-4 h-4" />
              <span>Transmit Dispatch Message</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10.5px] uppercase text-[#9ca3af] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Alex Mercer"
                    className="w-full bg-[#0e1015] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-[#9ca3af]/40 focus:border-[#fbbf24] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10.5px] uppercase text-[#9ca3af] mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@semiconductor.com"
                    className="w-full bg-[#0e1015] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-[#9ca3af]/40 focus:border-[#fbbf24] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10.5px] uppercase text-[#9ca3af] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="RTL Design Collaboration / Interview Request"
                  className="w-full bg-[#0e1015] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-[#9ca3af]/40 focus:border-[#fbbf24] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[10.5px] uppercase text-[#9ca3af] mb-1.5">
                  Message Payload *
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your requirements, project architecture, or interview timelines..."
                  className="w-full bg-[#0e1015] border border-white/15 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono placeholder-[#9ca3af]/40 focus:border-[#fbbf24] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-gold"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : status === "sent" ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Transmitted Successfully</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>

                {status === "sent" && (
                  <span className="font-mono text-xs text-[#34d399] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Message recorded in system
                  </span>
                )}
                {errorMsg && (
                  <span className="font-mono text-xs text-[#fbbf24]">{errorMsg}</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
