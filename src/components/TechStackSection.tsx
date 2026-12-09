import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SphereNode {
  skill: string;
  categoryId: string;
  accent: string;
  x: number;
  y: number;
  z: number;
}

export const TechStackSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [rotation, setRotation] = useState({ rx: 0.25, ry: 0.4 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const sphereNodes = useMemo<SphereNode[]>(() => {
    const entries: { skill: string; categoryId: string; accent: string }[] = [];
    const seen = new Set<string>();

    for (const cat of RESUME_DATA.skillCategories) {
      for (const skill of cat.skills) {
        if (!seen.has(skill)) {
          seen.add(skill);
          entries.push({ skill, categoryId: cat.id, accent: cat.accent });
        }
      }
    }

    const total = entries.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return entries.map((entry, idx) => {
      const y = 1 - (idx / (total - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * idx;
      return {
        ...entry,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    const tick = () => {
      if (!dragRef.current.active) {
        setRotation((prev) => ({ rx: prev.rx, ry: prev.ry + 0.003 }));
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.stack-reveal', {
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

  const projectedNodes = useMemo(() => {
    const cosY = Math.cos(rotation.ry);
    const sinY = Math.sin(rotation.ry);
    const cosX = Math.cos(rotation.rx);
    const sinX = Math.sin(rotation.rx);

    return sphereNodes
      .map((node) => {
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;

        const scale = (z2 + 1.9) / 2.9;
        return {
          ...node,
          px: 50 + x1 * 38,
          py: 50 + y2 * 38,
          pz: z2,
          scale,
        };
      })
      .sort((a, b) => a.pz - b.pz);
  }, [rotation, sphereNodes]);

  const constellationLinks = useMemo(() => {
    if (selectedCategory === 'all') return [];
    const activeNodes = projectedNodes.filter((n) => n.categoryId === selectedCategory);
    const links: { x1: number; y1: number; x2: number; y2: number; color: string }[] = [];
    for (let i = 0; i < activeNodes.length - 1; i++) {
      links.push({
        x1: activeNodes[i].px,
        y1: activeNodes[i].py,
        x2: activeNodes[i + 1].px,
        y2: activeNodes[i + 1].py,
        color: activeNodes[i].accent,
      });
    }
    return links;
  }, [projectedNodes, selectedCategory]);

  const activeCategoryObj = RESUME_DATA.skillCategories.find((c) => c.id === selectedCategory);

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative w-full px-5 py-24 sm:px-8 lg:px-12 xl:px-16 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <div className="stack-reveal mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
              04 // ENGINEERING ARSENAL
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
              TECH STACK CONSTELLATION
            </h2>
          </div>
          <div className="font-mono text-xs tracking-[0.16em] text-slate-400">
            DRAG SPHERE TO ORBIT · SELECT SYSTEM FOR CONSTELLATION
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center xl:gap-12">
          <div className="stack-reveal lg:col-span-5 xl:col-span-4">
            <div
              onPointerDown={(e) => {
                dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return;
                const dx = e.clientX - dragRef.current.lastX;
                const dy = e.clientY - dragRef.current.lastY;
                dragRef.current.lastX = e.clientX;
                dragRef.current.lastY = e.clientY;
                setRotation((prev) => ({
                  rx: Math.max(-1.2, Math.min(1.2, prev.rx + dy * 0.008)),
                  ry: prev.ry + dx * 0.008,
                }));
              }}
              onPointerUp={() => {
                dragRef.current.active = false;
              }}
              onPointerCancel={() => {
                dragRef.current.active = false;
              }}
              data-cursor="DRAG"
              className="hud-glass telemetry-corners relative mx-auto aspect-square w-full max-w-[520px] touch-none select-none overflow-hidden rounded-3xl p-4 lg:mx-0"
            >
              <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-white/[0.08]" />
              <div className="pointer-events-none absolute inset-16 rounded-full border border-[#00E5FF]/15" />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {constellationLinks.map((link, idx) => (
                  <line
                    key={idx}
                    x1={link.x1}
                    y1={link.y1}
                    x2={link.x2}
                    y2={link.y2}
                    stroke={link.color}
                    strokeWidth="0.35"
                    strokeOpacity="0.48"
                    strokeDasharray="1.2 1.2"
                  />
                ))}
              </svg>

              <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-slate-400">
                <Cpu className="h-3.5 w-3.5 text-[#00E5FF]" />
                <span>
                  {hoveredSkill ? `NODE // ${hoveredSkill.toUpperCase()}` : '3D SKILL MATRIX'}
                </span>
              </div>

              <div className="relative h-full w-full">
                {projectedNodes.map((node) => {
                  const isHighlighted =
                    selectedCategory === 'all' || node.categoryId === selectedCategory;
                  const isHovered = hoveredSkill === node.skill;

                  return (
                    <button
                      key={node.skill}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(node.skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onClick={() => setSelectedCategory(node.categoryId)}
                      style={{
                        left: `${node.px}%`,
                        top: `${node.py}%`,
                        transform: `translate(-50%, -50%) scale(${
                          isHovered ? 1.15 : 0.72 + node.scale * 0.42
                        })`,
                        opacity: isHighlighted ? 0.35 + node.scale * 0.65 : 0.14,
                        zIndex: Math.round((node.pz + 1) * 20),
                        borderColor:
                          isHovered || selectedCategory === node.categoryId
                            ? node.accent
                            : 'rgba(255,255,255,0.14)',
                      }}
                      className="absolute whitespace-nowrap rounded-full border bg-[#070B14]/90 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-100 shadow-lg backdrop-blur-sm transition-opacity duration-200"
                    >
                      <span
                        className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: node.accent }}
                      />
                      {node.skill}
                    </button>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.18em] text-slate-500">
                {sphereNodes.length} VERIFIED SKILLS
              </div>
            </div>
          </div>

          <div className="stack-reveal space-y-5 lg:col-span-7 xl:col-span-8">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                data-cursor="ALL"
                className={`rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
                  selectedCategory === 'all'
                    ? 'border-[#00E5FF] bg-[#00E5FF] font-semibold text-[#05070B]'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30'
                }`}
              >
                ALL SYSTEMS
              </button>
              {RESUME_DATA.skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  data-cursor={cat.code}
                  className={`rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                    selectedCategory === cat.id
                      ? 'border-[#00E5FF] bg-[#00E5FF]/15 font-semibold text-[#00E5FF]'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            {activeCategoryObj && (
              <div className="rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/[0.06] px-4 py-3 font-mono text-xs text-slate-200">
                <span className="text-[#00E5FF]">{activeCategoryObj.code} // </span>
                {activeCategoryObj.description}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {RESUME_DATA.skillCategories.map((cat, idx) => {
                const dimmed = selectedCategory !== 'all' && selectedCategory !== cat.id;
                const spanWide = idx === 1 ? 'xl:col-span-2' : '';
                return (
                  <div
                    key={cat.id}
                    className={`carbon-surface rounded-2xl border p-5 transition-all duration-300 ${spanWide} ${
                      dimmed
                        ? 'border-white/[0.04] opacity-40'
                        : 'border-white/[0.09] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-[10px] font-semibold tracking-[0.2em]"
                        style={{ color: cat.accent }}
                      >
                        {cat.code}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {cat.skills.length} MODULES
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                      {cat.label}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    {cat.activeTrack && (
                      <div className="mt-4 border-t border-white/[0.07] pt-3">
                        <a
                          href={cat.activeTrack.url}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="RUST"
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00E5FF] transition hover:text-white"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                          <span>{cat.activeTrack.label}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
