import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 14 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative px-4 py-24 sm:px-6 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Sector Header */}
        <div className="about-reveal mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
              02 // ENGINEER DOSSIER
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              THE ENGINEER BEHIND THE TELEMETRY
            </h2>
          </div>
          <div className="font-mono text-xs tracking-[0.18em] text-slate-400">
            B.TECH CSE CORE · AUG 2023 — PRESENT
          </div>
        </div>

        {/* Main Split Grid: Interactive 3D Holographic Profile + Narrative */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive 3D Perspective Monolith */}
          <div className="about-reveal lg:col-span-5" style={{ perspective: '1200px' }}>
            <div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              data-cursor="INSPECT"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'transform 0.1s linear',
              }}
              className="hud-glass telemetry-corners relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Subtle animated scanline */}
              <div className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#00E5FF]/[0.06] to-transparent" />

              {/* Abstract 3D Holographic Orbital Emblem */}
              <div className="relative mx-auto mb-6 flex h-52 w-52 items-center justify-center">
                <svg viewBox="0 0 220 220" className="h-full w-full">
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="50%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="110"
                    cy="110"
                    r="96"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="88"
                    ry="34"
                    fill="none"
                    stroke="url(#avatarGrad)"
                    strokeWidth="1.5"
                    transform="rotate(-24 110 110)"
                  />
                  <ellipse
                    cx="110"
                    cy="110"
                    rx="88"
                    ry="34"
                    fill="none"
                    stroke="rgba(0,229,255,0.45)"
                    strokeWidth="1.2"
                    transform="rotate(34 110 110)"
                  />
                  <polygon
                    points="110,48 164,79 164,141 110,172 56,141 56,79"
                    fill="rgba(0,229,255,0.06)"
                    stroke="#00E5FF"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="110,68 146,89 146,131 110,152 74,131 74,89"
                    fill="rgba(37,99,235,0.12)"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="1"
                  />
                  <text
                    x="110"
                    y="116"
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="22"
                    fontFamily="Syne, sans-serif"
                    fontWeight="800"
                    letterSpacing="2"
                  >
                    NHSC
                  </text>
                </svg>
                <div className="pulse-ring pointer-events-none absolute inset-4 rounded-full border border-[#00E5FF]/20" />
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <div className="font-display text-xl font-bold text-white">
                  {RESUME_DATA.identity.name}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]">
                  VIT-AMARAVATI · B.TECH CSE CORE
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Driven by first-principles computer science and the craft of shipping reliable
                  full-stack &amp; Generative AI systems.
                </p>

                {/* Verified Academic & Certification Signals */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {RESUME_DATA.about.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                    >
                      <div className="font-display text-2xl font-extrabold text-white">
                        {metric.value}
                        <span className="text-sm font-semibold text-[#00E5FF]">{metric.suffix}</span>
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{metric.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story, Strengths & Trajectory */}
          <div className="space-y-8 lg:col-span-7">
            <div className="about-reveal">
              <h3 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {RESUME_DATA.about.headline}
              </h3>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
                {RESUME_DATA.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Core CS Coursework + Engineering Mindset */}
            <div className="about-reveal grid gap-4 sm:grid-cols-2">
              <div className="carbon-surface rounded-2xl border border-white/[0.08] p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00E5FF]">
                  <Cpu className="h-4 w-4" />
                  <span>CORE CS FOUNDATION</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.about.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="carbon-surface rounded-2xl border border-white/[0.08] p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C3AED]">
                  <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                  <span>OPERATING PRINCIPLES</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.about.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Educational Progression Track */}
            <div className="about-reveal rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                <GraduationCap className="h-4 w-4 text-[#00E5FF]" />
                <span>ACADEMIC TRAJECTORY</span>
              </div>

              <div className="relative space-y-5 border-l border-white/10 pl-5">
                <div className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white">
                      Vellore Institute of Technology - Amaravati
                    </div>
                    <span className="font-mono text-[11px] text-[#00E5FF]">AUG 2023 — CURRENT</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-400">
                    B.Tech in Computer Science &amp; Engineering (Core) · GPA: 9.0 / 10.0
                  </div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#2563EB] bg-[#05070B]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white">FIITJEE Junior College</div>
                    <span className="font-mono text-[11px] text-slate-400">INTERMEDIATE (12TH)</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-400">MPC Stream · 92.2%</div>
                </div>

                <div className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#10B981] bg-[#05070B]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white">VIBGYOR International School</div>
                    <span className="font-mono text-[11px] text-slate-400">10TH GRADE</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>100% Score</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
