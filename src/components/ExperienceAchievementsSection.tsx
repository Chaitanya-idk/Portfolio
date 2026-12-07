import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceAchievementsSection: React.FC = () => {
  const expRef = useRef<HTMLElement>(null);
  const achRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (expRef.current) {
        gsap.from(expRef.current.querySelectorAll('.exp-card'), {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: expRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }

      if (achRef.current) {
        gsap.from(achRef.current.querySelectorAll('.ach-card'), {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: achRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const certifications = RESUME_DATA.achievements.filter((a) => a.sector === 'achievement');
  const academicHonors = RESUME_DATA.achievements.filter((a) => a.sector === 'education');

  return (
    <div className="relative w-full px-5 py-24 sm:px-8 lg:px-12 xl:px-16 lg:py-32">
      <div className="mx-auto w-full max-w-[1680px] space-y-24">
        {/* 05 — EXPERIENCE & LEADERSHIP */}
        <section id="experience" ref={expRef} className="scroll-mt-24">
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

          <div className="grid gap-6 lg:grid-cols-3">
            {RESUME_DATA.experienceEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className="exp-card hud-glass telemetry-corners flex flex-col justify-between rounded-3xl p-6 sm:p-8"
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
        <section id="achievements" ref={achRef} className="scroll-mt-24">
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

          {/* 2-Column Verified Industry Certifications */}
          <div className="grid gap-6 lg:grid-cols-2">
            {certifications.map((cert, idx) => (
              <div
                key={cert.id}
                className="ach-card hud-glass telemetry-corners flex flex-col justify-between rounded-3xl p-6 transition hover:border-[#00E5FF]/45 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00E5FF]">
                      <Award className="h-3.5 w-3.5" />
                      <span>
                        0{idx + 1} · {cert.tag}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#10B981]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{cert.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {cert.title}
                  </h3>
                  <div className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#00E5FF]">
                    {cert.organization}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {cert.summary}
                  </p>
                </div>

                {cert.link && (
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      {cert.highlights[0]}
                    </span>
                    <a
                      href={cert.link.url}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="VERIFY"
                      className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#05070B]"
                    >
                      <span>{cert.link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Balanced 3-Column Academic Distinctions Row */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="ach-card carbon-surface telemetry-corners rounded-2xl border border-white/[0.09] p-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                <span className="text-[#00E5FF]">B.TECH CSE CORE</span>
                <span className="text-slate-400">2023 — CURRENT</span>
              </div>
              <div className="mt-3 font-display text-3xl font-extrabold text-white">
                9.0 <span className="text-base font-semibold text-[#00E5FF]">/ 10.0 GPA</span>
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">
                Vellore Institute of Technology - Amaravati
              </div>
              <div className="mt-1 text-xs text-slate-400">
                Data Structures, OOP with Java, DBMS, Operating Systems, Machine Learning
              </div>
            </div>

            {academicHonors.map((item) => (
              <div
                key={item.id}
                className="ach-card carbon-surface telemetry-corners rounded-2xl border border-white/[0.09] p-6"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                  <span className="text-[#A78BFA]">{item.tag}</span>
                  <span className="text-slate-400">{item.period}</span>
                </div>
                <div className="mt-3 font-display text-3xl font-extrabold text-white">
                  {item.title}
                </div>
                <div className="mt-1 text-sm font-medium text-slate-200">{item.organization}</div>
                <div className="mt-1 text-xs text-slate-400">{item.summary}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
