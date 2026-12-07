import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Download, Gauge, Terminal } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TelemetryMode, useTelemetryMode } from '../context/TelemetryContext';

interface HeroSectionProps {
  ready: boolean;
  onExploreWork: () => void;
}

const TELEMETRY_MODES: { id: TelemetryMode; label: string }[] = [
  { id: 'cruise', label: 'CRUISE' },
  { id: 'overdrive', label: 'OVERDRIVE' },
  { id: 'stealth', label: 'STEALTH' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onExploreWork }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { mode, setMode } = useTelemetryMode();
  const [pointerCoords, setPointerCoords] = useState({ x: '0000', y: '0000' });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPointerCoords({
        x: String(Math.round(e.clientX)).padStart(4, '0'),
        y: String(Math.round(e.clientY)).padStart(4, '0'),
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!ready || reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-line-mask > span', {
        yPercent: 115,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between px-5 pb-8 pt-24 sm:px-8 lg:px-12 xl:px-16 lg:pt-28"
    >
      {/* Full-Width Top Telemetry Bar Inside Hero */}
      <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="hero-reveal flex items-center gap-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 sm:text-[11px]">
            SECTOR 01 // ONLINE · VIT-AP CSE 9.0 GPA
          </span>
        </div>
        <div className="hero-reveal hidden items-center gap-6 font-mono text-[10px] tracking-[0.22em] text-slate-400 md:flex">
          <span>FULL-STACK × GENERATIVE AI</span>
          <span className="text-[#00E5FF]">PTR [{pointerCoords.x} : {pointerCoords.y}]</span>
        </div>
      </div>

      {/* Full-Width Asymmetric Hero Stage */}
      <div className="mx-auto my-auto grid w-full max-w-[1680px] items-end gap-10 py-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8 xl:col-span-9">
          <div className="hero-reveal mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/[0.08] px-4 py-1.5 backdrop-blur-md">
            <Terminal className="h-3.5 w-3.5 text-[#00E5FF]" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              {RESUME_DATA.identity.name}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.05rem,4.7vw,5.1rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-white">
            <span className="hero-line-mask block overflow-y-clip pb-1">
              <span className="block">CHALLENGING</span>
            </span>
            <span className="hero-line-mask block overflow-y-clip pb-1">
              <span className="block">
                THE{' '}
                <span className="bg-gradient-to-r from-[#00E5FF] via-[#60A5FA] to-[#A78BFA] bg-clip-text text-transparent">
                  LIMITS
                </span>
              </span>
            </span>
            <span className="hero-line-mask block overflow-y-clip pb-1">
              <span className="block">OF CODE.</span>
            </span>
          </h1>

          <p className="hero-reveal mt-6 font-mono text-xs uppercase tracking-[0.22em] text-[#00E5FF] sm:text-sm">
            {RESUME_DATA.identity.title}
          </p>

          <p className="hero-reveal mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl">
            {RESUME_DATA.hero.intro}
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={onExploreWork}
              cursorLabel="WORK"
              className="group inline-flex items-center gap-3 rounded-full bg-[#00E5FF] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#05070B] shadow-[0_0_32px_rgba(0,229,255,0.35)] transition hover:bg-white"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={RESUME_DATA.identity.resumePdfPath}
              download={RESUME_DATA.identity.resumeDownloadName}
              cursorLabel="PDF"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.05] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:border-[#00E5FF]/60 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF]"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>DOWNLOAD RESUME</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right-Pinned Interactive Telemetry Deck */}
        <div className="hero-reveal lg:col-span-4 xl:col-span-3">
          <div className="hud-glass telemetry-corners rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-slate-400">
                <Gauge className="h-3.5 w-3.5 text-[#00E5FF]" />
                <span>3D CORE MODE</span>
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase text-[#00E5FF]">
                {mode}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-white/[0.08] bg-[#05070B]/70 p-1">
              {TELEMETRY_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  data-cursor="MODE"
                  className={`rounded-md py-1.5 font-mono text-[9px] font-semibold tracking-[0.14em] transition ${
                    mode === m.id
                      ? 'bg-[#00E5FF] text-[#05070B]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">BASE</span>
                <span className="text-white">VIJAYAWADA, IN</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">INSTITUTE</span>
                <span className="text-white">VIT-AMARAVATI</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">GPA INDEX</span>
                <span className="text-[#00E5FF]">9.0 / 10.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CERTIFIED</span>
                <span className="text-white">AWS SAA · ORACLE AI</span>
              </div>
            </div>

            <a
              href={RESUME_DATA.identity.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] tracking-[0.16em] text-slate-300 transition hover:text-[#00E5FF]"
            >
              <span>GITHUB.COM/CHAITANYA-IDK</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Hero Telemetry Strip */}
      <div className="hero-reveal mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 font-mono text-[10px] tracking-[0.2em] text-slate-400">
        <div>{RESUME_DATA.identity.coordinates}</div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">SCROLL TO ENGAGE TELEMETRY</span>
          <span className="inline-flex h-5 w-3 items-start justify-center rounded-full border border-white/30 p-0.5">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-[#00E5FF]" />
          </span>
        </div>
      </div>
    </section>
  );
};
