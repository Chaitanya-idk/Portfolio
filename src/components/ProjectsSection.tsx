import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Lock,
  Play,
  ScanLine,
  Terminal,
} from 'lucide-react';
import { ProjectItem, RESUME_DATA } from '../data/resume';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SAGE_TRACE_DESCRIPTIONS = [
  'Ingests leaf photograph across 5 supported crop classes for visual symptom isolation.',
  'Runs fine-tuned Qwen2.5-VL (trained via Kaggle GPU) to interpret foliar lesions & context.',
  'Queries ChromaDB vector embeddings to retrieve grounded treatment & crop knowledge.',
  'FastAPI orchestrates inference latency and validates structured advisory schema.',
  'React + TypeScript interface renders diagnosis alongside cited knowledge base sources.',
];

const ProjectVisualStage: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [activeNode, setActiveNode] = useState<number>(0);
  const [showPlaintext, setShowPlaintext] = useState<boolean>(false);
  const [runnerRan, setRunnerRan] = useState<boolean>(false);

  if (project.themeVariant === 'sage') {
    return (
      <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#00E5FF]/25 bg-[#060C16] p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(0, 229, 255, 0.22), transparent 55%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.2), transparent 50%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.2em]">
          <span className="flex items-center gap-2 text-[#00E5FF]">
            <ScanLine className="h-3.5 w-3.5" />
            VISION-LANGUAGE + RAG PIPELINE
          </span>
          <span className="text-[#10B981]">5 CROPS · KAGGLE GPU</span>
        </div>

        <div className="relative z-10 my-5 grid items-center gap-5 sm:grid-cols-5">
          <div className="flex items-center justify-center sm:col-span-2">
            <svg viewBox="0 0 180 180" className="h-40 w-40">
              <circle cx="90" cy="90" r="76" fill="none" stroke="rgba(0,229,255,0.2)" strokeDasharray="4 4" />
              <circle cx="90" cy="90" r="56" fill="rgba(16,185,129,0.07)" stroke="rgba(16,185,129,0.45)" />
              <path
                d="M90 36 C126 56, 134 102, 90 144 C46 102, 54 56, 90 36 Z"
                fill="rgba(0,229,255,0.12)"
                stroke="#00E5FF"
                strokeWidth="1.6"
              />
              <line x1="90" y1="42" x2="90" y2="140" stroke="#10B981" strokeWidth="1.4" />
              <line x1="90" y1="74" x2="112" y2="62" stroke="#10B981" strokeWidth="1" />
              <line x1="90" y1="96" x2="66" y2="82" stroke="#10B981" strokeWidth="1" />
              <line x1="90" y1="114" x2="110" y2="102" stroke="#10B981" strokeWidth="1" />
              <rect x="24" y="86" width="132" height="2" fill="#00E5FF" opacity="0.65" />
            </svg>
          </div>

          <div className="space-y-1.5 sm:col-span-3">
            {project.architectureNodes.map((node, idx) => (
              <button
                key={node}
                type="button"
                onClick={() => setActiveNode(idx)}
                data-cursor="NODE"
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left font-mono text-[11px] transition ${
                  activeNode === idx
                    ? 'border-[#00E5FF]/60 bg-[#00E5FF]/15 text-white'
                    : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span>
                  0{idx + 1} · {node}
                </span>
                <span className="text-[9px] text-[#10B981]">
                  {activeNode === idx ? 'INSPECT' : 'OK'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 rounded-lg border border-white/[0.08] bg-black/40 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
          <span className="text-[#00E5FF]">TRACE 0{activeNode + 1}: </span>
          {SAGE_TRACE_DESCRIPTIONS[activeNode]}
        </div>
      </div>
    );
  }

  if (project.themeVariant === 'vschat') {
    return (
      <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#7C3AED]/30 bg-[#070914] p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 20% 25%, rgba(124, 58, 237, 0.25), transparent 55%), radial-gradient(circle at 85% 80%, rgba(0, 229, 255, 0.16), transparent 50%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.2em]">
          <span className="flex items-center gap-2 text-[#A78BFA]">
            <Lock className="h-3.5 w-3.5" />
            ZERO-KNOWLEDGE E2EE MATRIX
          </span>
          <button
            type="button"
            onClick={() => setShowPlaintext((p) => !p)}
            data-cursor="VIEW"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/50 bg-[#7C3AED]/15 px-3 py-1 text-[9px] text-[#DDD6FE] transition hover:bg-[#7C3AED]/30"
          >
            {showPlaintext ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            <span>{showPlaintext ? 'CLIENT VIEW' : 'SERVER VIEW'}</span>
          </button>
        </div>

        <div className="relative z-10 my-5 space-y-3">
          <div className="grid grid-cols-3 items-center gap-2.5 rounded-xl border border-white/10 bg-black/45 p-3.5 font-mono text-[10px]">
            <div className="rounded-lg border border-[#00E5FF]/35 bg-[#00E5FF]/10 p-3 text-center">
              <div className="text-[#00E5FF]">CLIENT A</div>
              <div className="mt-1 text-[9px] text-slate-400">ENCRYPT LOCAL</div>
            </div>
            <div className="text-center">
              <div className="text-[9px] tracking-[0.18em] text-[#A78BFA]">
                {showPlaintext ? 'CLIENT DECRYPTED' : 'BLIND SERVER'}
              </div>
              <div className="my-2 h-[2px] w-full bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#00E5FF]" />
              <div className="truncate rounded bg-white/[0.04] px-2 py-1 text-[9px] text-slate-300">
                {showPlaintext ? '"Watch party @ 21:00"' : '9f8a7c2e1b04d...'}
              </div>
            </div>
            <div className="rounded-lg border border-[#7C3AED]/45 bg-[#7C3AED]/15 p-3 text-center">
              <div className="text-[#C4B5FD]">CLIENT B</div>
              <div className="mt-1 text-[9px] text-slate-400">DECRYPT LOCAL</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {project.architectureNodes.slice(0, 4).map((node, idx) => (
              <div
                key={node}
                className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 font-mono text-[10px] text-slate-300"
              >
                <span className="mr-1.5 text-[#A78BFA]">0{idx + 1}</span>
                {node}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
          <span>TRANSPORT: FASTIFY + SOCKET.IO</span>
          <span className="text-[#A78BFA]">VOICE · VIDEO · WATCH PARTY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#2563EB]/30 bg-[#060A14] p-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 75% 25%, rgba(37, 99, 235, 0.25), transparent 55%), radial-gradient(circle at 20% 80%, rgba(0, 229, 255, 0.14), transparent 50%)',
        }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] tracking-[0.2em]">
        <span className="flex items-center gap-2 text-[#60A5FA]">
          <Code2 className="h-3.5 w-3.5" />
          INTERACTIVE UI PREVIEW
        </span>
        <button
          type="button"
          onClick={() => setRunnerRan((p) => !p)}
          data-cursor="RUN"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3 py-1 text-[9px] text-[#00E5FF] transition hover:bg-[#00E5FF] hover:text-[#05070B]"
        >
          <Play className="h-2.5 w-2.5" />
          <span>{runnerRan ? 'RESET TRACE' : 'SIMULATE RUN'}</span>
        </button>
      </div>

      <div className="relative z-10 my-5 rounded-xl border border-white/10 bg-[#04070D] p-4 font-mono text-[11px]">
        <div className="mb-2.5 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-2 text-[10px] text-slate-500">codeez // runner.tsx</span>
        </div>
        <div className="space-y-1.5 text-slate-300">
          <div>
            <span className="text-[#60A5FA]">const</span>{' '}
            <span className="text-[#00E5FF]">submitSolution</span> ={' '}
            <span className="text-slate-400">async (code) =&gt; {'{'}</span>
          </div>
          <div className="pl-4 text-slate-400">
            return fetch(<span className="text-emerald-400">&quot;/api/execute&quot;</span>,{' '}
            {'{ method: "POST", body }'});
          </div>
          <div className="text-slate-400">{'}'};</div>
        </div>
        {runnerRan && (
          <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[10px] text-emerald-300">
            POST /api/execute → 200 OK · Backend response rendered in runner
          </div>
        )}
        <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3">
          {project.architectureNodes.map((n) => (
            <span
              key={n}
              className="rounded border border-[#2563EB]/35 bg-[#2563EB]/10 px-2.5 py-1 text-[10px] text-slate-200"
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
        <span>INTERFACE: PROBLEM BROWSER</span>
        <span className="text-[#60A5FA]">STACK: REACT · REST APIS</span>
      </div>
    </div>
  );
};

const ProjectShowcaseCard: React.FC<{ project: ProjectItem; index: number }> = ({
  project,
  index,
}) => {
  const [expanded, setExpanded] = useState(index === 0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const previewRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  const isEven = index % 2 === 1;

  return (
    <article
      id={`project-${project.id}`}
      className="project-card hud-glass telemetry-corners group rounded-3xl p-6 transition-colors duration-300 hover:border-white/20 sm:p-8 lg:p-10 xl:p-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div
          className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
          style={{ perspective: '1200px' }}
        >
          <div
            ref={previewRef}
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.09s linear',
            }}
          >
            <ProjectVisualStage project={project} />
          </div>
        </div>

        <div className={`space-y-5 lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="font-display text-4xl font-extrabold tracking-tighter xl:text-5xl"
                style={{ color: project.accent }}
              >
                {project.code}
              </span>
              <span className="h-5 w-px bg-white/15" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                SPEC // 0{index + 1} OF 0{RESUME_DATA.projects.length}
              </span>
            </div>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="REPO"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-white transition hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <a
                href={RESUME_DATA.identity.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="PROFILE"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-slate-400 transition hover:border-white/30 hover:text-white"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>GITHUB PROFILE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div>
            <h3 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl">
              {project.name}
            </h3>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#00E5FF]">
              {project.subtitle}
            </p>
          </div>

          <p className="text-base leading-relaxed text-slate-200 xl:text-lg">{project.oneLiner}</p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                PROBLEM SOLVED
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {project.problem}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00E5FF]">
                MY CONTRIBUTION
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {project.contribution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-slate-200"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              data-cursor={expanded ? 'LESS' : 'MORE'}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 transition hover:text-[#00E5FF]"
            >
              <span className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[#00E5FF]" />
                <span>{expanded ? 'HIDE SYSTEM FEATURES' : 'INSPECT SYSTEM FEATURES'}</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  expanded ? 'rotate-180 text-[#00E5FF]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: project.accent }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </div>
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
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

  const jumpToProject = (id: string) => {
    const el = document.getElementById(`project-${id}`);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full px-5 py-24 sm:px-8 lg:px-12 xl:px-16 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#00E5FF]">
              03 // ENGINEERING SHOWCASE
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl">
              FLAGSHIP BUILDS &amp; SYSTEMS
            </h2>
          </div>

          {/* Quick Spec Jump Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {RESUME_DATA.projects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => jumpToProject(proj.id)}
                data-cursor={proj.code}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-300 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                {proj.code} · {proj.name.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          {RESUME_DATA.projects.map((project, idx) => (
            <ProjectShowcaseCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
