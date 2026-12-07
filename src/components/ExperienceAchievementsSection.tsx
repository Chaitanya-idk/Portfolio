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
    <div ref={sectionRef} className="relative px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl space-y-24">
        {/* 05 — EXPERIENCE & LEADERSHIP */}
        <section id="experience" className="scroll-mt-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
                05 // FLIGHT LOG
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                EXPERIENCE &amp; LEADERSHIP
              </h2>
            </div>
            <div className="font-mono text-xs tracking-[0.18em] text-slate-400">
              ENGINEERING TRACK · COMMUNITY · EXPOS
            </div>
          </div>

          <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
            {RESUME_DATA.experienceEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className="timeline-card hud-glass telemetry-corners relative rounded-2xl p-6 sm:p-7"
              >
                {/* Telemetry Milestone Marker */}
                <span className="absolute -left-[31px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#00E5FF] bg-[#05070B] sm:-left-[47px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00E5FF]">
                      0{idx + 1} · {entry.tag}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{entry.period}</span>
                  </div>
                  <Compass className="h-4 w-4 text-slate-500" />
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">{entry.title}</h3>
                <div className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-slate-400">
                  {entry.organization}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{entry.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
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
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                CERTIFICATIONS &amp; ACHIEVEMENTS
              </h2>
            </div>
            <div className="font-mono text-xs tracking-[0.18em] text-slate-400">
              AWS · ORACLE · ACADEMIC HONORS
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {RESUME_DATA.achievements.map((item) => (
              <div
                key={item.id}
                className="timeline-card carbon-surface telemetry-corners flex flex-col justify-between rounded-2xl border border-white/[0.09] p-6 transition hover:border-[#00E5FF]/40 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#00E5FF]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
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
