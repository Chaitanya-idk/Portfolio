import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onBackToTop: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onBackToTop }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Email: ${RESUME_DATA.identity.email}`);
    }
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setStatusMessage('Please fill in your name, email, and message before launching.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${RESUME_DATA.identity.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Mail client opened with your prepared transmission.');
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.08] px-4 pb-12 pt-24 sm:px-6 lg:px-10 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Sector Tag */}
        <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
          07 // FINAL DESTINATION · UPLINK
        </div>

        {/* Cinematic Closing Heading */}
        <h2 className="max-w-4xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
          LET&apos;S BUILD{' '}
          <span className="bg-gradient-to-r from-[#00E5FF] via-[#60A5FA] to-[#A78BFA] bg-clip-text text-transparent">
            SOMETHING EXTRAORDINARY.
          </span>
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Coordinates & Social Telemetry */}
          <div className="space-y-6 lg:col-span-6">
            <p className="max-w-lg text-base leading-relaxed text-slate-300">
              Open to software engineering roles, full-stack &amp; Generative AI internships or
              full-time opportunities, and ambitious technical collaborations.
            </p>

            {/* Primary Email Copy + Mailto Card */}
            <div className="hud-glass telemetry-corners rounded-2xl p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                DIRECT TRANSMISSION CHANNEL
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${RESUME_DATA.identity.email}`}
                  data-cursor="MAIL"
                  className="font-display text-lg font-bold text-white transition hover:text-[#00E5FF] sm:text-xl"
                >
                  {RESUME_DATA.identity.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#05070B]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
                </button>
              </div>
            </div>

            {/* Verified Contact & Profile Links */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={RESUME_DATA.identity.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="carbon-surface group flex items-center justify-between rounded-xl border border-white/[0.08] p-4 transition hover:border-[#00E5FF]/50"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                    GITHUB
                  </div>
                  <div className="mt-1 font-mono text-xs text-white group-hover:text-[#00E5FF]">
                    @Chaitanya-idk
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#00E5FF]" />
              </a>

              <a
                href={RESUME_DATA.identity.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN"
                className="carbon-surface group flex items-center justify-between rounded-xl border border-white/[0.08] p-4 transition hover:border-[#00E5FF]/50"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                    LINKEDIN
                  </div>
                  <div className="mt-1 font-mono text-xs text-white group-hover:text-[#00E5FF]">
                    hema-sai-chaitanya-neeli
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#00E5FF]" />
              </a>

              <a
                href={`tel:${RESUME_DATA.identity.phoneRaw}`}
                data-cursor="CALL"
                className="carbon-surface group flex items-center justify-between rounded-xl border border-white/[0.08] p-4 transition hover:border-[#00E5FF]/50"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                    PHONE
                  </div>
                  <div className="mt-1 font-mono text-xs text-white group-hover:text-[#00E5FF]">
                    {RESUME_DATA.identity.phone}
                  </div>
                </div>
                <Phone className="h-4 w-4 text-slate-400 group-hover:text-[#00E5FF]" />
              </a>

              <div className="carbon-surface flex items-center justify-between rounded-xl border border-white/[0.08] p-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                    LOCATION
                  </div>
                  <div className="mt-1 font-mono text-xs text-white">
                    {RESUME_DATA.identity.location}
                  </div>
                </div>
                <MapPin className="h-4 w-4 text-[#00E5FF]" />
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton
                href={RESUME_DATA.identity.resumePdfPath}
                download={RESUME_DATA.identity.resumeDownloadName}
                cursorLabel="PDF"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
              >
                <Download className="h-4 w-4" />
                <span>DOWNLOAD FULL RESUME (PDF)</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Interactive Mailto Transmission Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleTransmit}
              className="hud-glass telemetry-corners space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
                  <Mail className="h-4 w-4" />
                  <span>COMPOSE TRANSMISSION</span>
                </div>
                <span className="font-mono text-[10px] text-slate-400">DIRECT MAILTO UPLINK</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    YOUR NAME
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Engineer Name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    YOUR EMAIL
                  </span>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  MESSAGE PAYLOAD
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project ideas, or collaboration notes..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#05070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00E5FF] focus:outline-none"
                />
              </label>

              {statusMessage && (
                <div className="rounded-lg border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3.5 py-2.5 font-mono text-xs text-[#00E5FF]">
                  {statusMessage}
                </div>
              )}

              <MagneticButton
                type="submit"
                cursorLabel="SEND"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#00E5FF] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#05070B] shadow-[0_0_28px_rgba(0,229,255,0.3)] transition hover:bg-white sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>LAUNCH TRANSMISSION</span>
              </MagneticButton>
            </form>
          </div>
        </div>

        {/* Bottom Footer Signature & Back To Launchpad */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8 font-mono text-[11px] tracking-[0.16em] text-slate-500">
          <div>
            © {new Date().getFullYear()} {RESUME_DATA.identity.name.toUpperCase()} · CRAFTED WITH
            REACT, THREE.JS &amp; GSAP
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            data-cursor="LAUNCH"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[10px] tracking-[0.2em] text-slate-300 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
          >
            <span>BACK TO LAUNCHPAD</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
