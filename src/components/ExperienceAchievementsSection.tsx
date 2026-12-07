import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CheckCircle2, Compass } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceAchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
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

  return (
    <div
      ref={sectionRef}
      className="relative w-full px-5 py-24 sm:px-8 lg:px-12 xl:px-16 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] space-y-28">
        {/* 05 — EXPERIENCE & LEADERSHIP */}
        <section id="experience" className="scroll-mt-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
                05 // FLIGHT LOG
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
                EXPERIENCE &amp; LEADERSHIP
              </h2>
            </div>
            <div className="font-mono text-xs tracking-[0.18em] text-slate-400">
              ENGINEERING TRACK · COMMUNITY · EXPOS
            </div>
          </div>

          {/* Horizontal 3-Column Flight Log Grid on Desktop */}
          <div className="grid gap-6 lg:grid-cols-3">
            {RESUME_DATA.experienceEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className="timeline-card hud-glass telemetry-corners flex flex-col justify-between rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00E5FF]">
                      0{idx + 1} · {entry.tag}
                    </span>
                    <Compass className="h-4 w-4 text-slate-500" />
                  </div>

                  <div className="mt-3 font-mono text-[11px] tracking-[0.14em] text-slate-400">
                    {entry.period}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {entry.title}
                  </h3>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#00E5FF]/85">
                    {entry.organization}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{entry.summary}</p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — ACHIEVEMENTS & CERTIFICATIONS */}
        <section id="achievements" className="scroll-mt-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#A78BFA]">
                06 // VERIFIED CREDENTIALS
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
                CERTIFICATIONS &amp; ACHIEVEMENTS
              </h2>
            </div>
            <div className="font-mono text-xs tracking-[0.18em] text-slate-400">
              AWS · ORACLE · ACADEMIC HONORS
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {RESUME_DATA.achievements.map((item) => (
              <div
                key={item.id}
                className="timeline-card carbon-surface telemetry-corners flex flex-col justify-between rounded-3xl border border-white/[0.09] p-6 transition hover:border-[#00E5FF]/40 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00E5FF]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.tag}</span>
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
                    {item.period}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <div className="mt-1 font-mono text-xs text-slate-400">{item.organization}</div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                </div>

                {item.link && (
                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VERIFY"
                      className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00E5FF] transition hover:text-white"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
