import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Download, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

interface OrbitalNavProps {
  activeId: string;
  scrollProgress: number;
  onNavigate: (id: string) => void;
}

export const OrbitalNav: React.FC<OrbitalNavProps> = ({
  activeId,
  scrollProgress,
  onNavigate,
}) => {
  const [dialOpen, setDialOpen] = useState(false);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);

  const activeNav =
    RESUME_DATA.navigation.find((n) => n.id === activeId) || RESUME_DATA.navigation[0];
  const activeIndex = RESUME_DATA.navigation.findIndex((n) => n.id === activeId);
  const previewIndex = hoveredSector
    ? RESUME_DATA.navigation.findIndex((n) => n.id === hoveredSector)
    : activeIndex;

  const dialRotation = (previewIndex / RESUME_DATA.navigation.length) * 360;

  return (
    <>
      {/* Top F1 Telemetry Status Header */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.07] bg-[#05070B]/75 backdrop-blur-xl">
        {/* Scroll Progress Telemetry Hairline */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-[#2563EB] via-[#00E5FF] to-[#7C3AED] transition-all duration-150"
            style={{ width: `${Math.max(2, scrollProgress * 100)}%` }}
          />
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Left Callsign */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            data-cursor="HOME"
            className="group flex items-center gap-3 text-left"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
            </div>
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-[0.22em] text-white transition-colors group-hover:text-[#00E5FF]">
                {RESUME_DATA.identity.shortCallsign}
              </div>
              <div className="hidden font-mono text-[9px] tracking-[0.18em] text-slate-400 sm:block">
                CHAITANYA · {activeNav.num} // {activeNav.label}
              </div>
            </div>
          </button>

          {/* Center Compact Telemetry Sector Strip (Desktop) */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 lg:flex"
          >
            {RESUME_DATA.navigation.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  data-cursor={item.num}
                  className={`relative rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#05070B]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 font-semibold">
                    <span className={isActive ? 'text-[#05070B]/70' : 'text-[#00E5FF]/70'}>
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Orbital Dial Trigger & Resume Download */}
          <div className="flex items-center gap-2.5">
            <a
              href={RESUME_DATA.identity.resumePdfPath}
              download={RESUME_DATA.identity.resumeDownloadName}
              data-cursor="PDF"
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-slate-200 transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>RESUME</span>
            </a>

            <button
              type="button"
              onClick={() => setDialOpen(true)}
              data-cursor="ORBIT"
              aria-label="Open orbital navigation deck"
              className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>ORBITAL NAV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Right-Edge Telemetry Sector Rail (Desktop XL) */}
      <aside
        aria-label="Sector telemetry indicator"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {RESUME_DATA.navigation.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              data-cursor={item.num}
              className="group flex items-center gap-2.5 py-0.5 text-right"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.18em] transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 text-[#00E5FF] opacity-100'
                    : 'translate-x-2 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {item.num} · {item.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]'
                    : 'w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Interactive 3D-Inspired Orbital Navigation Deck Overlay */}
      <AnimatePresence>
        {dialOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#05070B]/90 p-6 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Orbital Navigation System"
          >
            <div className="bg-telemetry-grid absolute inset-0 opacity-40" />

            <button
              type="button"
              onClick={() => setDialOpen(false)}
              data-cursor="CLOSE"
              aria-label="Close orbital navigation"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative grid w-full max-w-5xl items-center gap-10 lg:grid-cols-2">
              {/* Interactive Rotating Orbital Ring Dial */}
              <div className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]">
                {/* Outer static coordinate ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-white/15" />

                {/* Rotating directional telemetry pointer ring */}
                <motion.div
                  animate={{ rotate: dialRotation }}
                  transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                  className="absolute inset-6 rounded-full border-2 border-[#00E5FF]/35"
                >
                  <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-[#00E5FF] bg-[#05070B]" />
                </motion.div>

                {/* Inner counter-ring */}
                <motion.div
                  animate={{ rotate: -dialRotation * 0.6 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 24 }}
                  className="absolute inset-16 rounded-full border border-[#2563EB]/45"
                />

                {/* Center Telemetry Readout */}
                <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/10 bg-[#0A0E17]/90 text-center shadow-[0_0_50px_rgba(0,229,255,0.12)]">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#00E5FF]">
                    SECTOR {RESUME_DATA.navigation[previewIndex]?.num}
                  </span>
                  <span className="mt-1 font-display text-lg font-bold tracking-tight text-white">
                    {RESUME_DATA.navigation[previewIndex]?.label}
                  </span>
                  <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-slate-400">
                    {RESUME_DATA.navigation[previewIndex]?.telemetry}
                  </span>
                </div>

                {/* Orbital Sector Nodes around circumference */}
                {RESUME_DATA.navigation.map((item, idx) => {
                  const angleRad = ((idx / RESUME_DATA.navigation.length) * Math.PI * 2) - Math.PI / 2;
                  const radius = 48; // % from center
                  const left = 50 + radius * Math.cos(angleRad);
                  const top = 50 + radius * Math.sin(angleRad);
                  const isActive = item.id === activeId;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setHoveredSector(item.id)}
                      onMouseLeave={() => setHoveredSector(null)}
                      onClick={() => {
                        onNavigate(item.id);
                        setDialOpen(false);
                      }}
                      data-cursor={item.num}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider transition-all ${
                        isActive
                          ? 'border-[#00E5FF] bg-[#00E5FF] text-[#05070B] shadow-[0_0_18px_rgba(0,229,255,0.55)]'
                          : 'border-white/20 bg-[#0A0E17] text-slate-200 hover:border-[#00E5FF]/80 hover:text-[#00E5FF]'
                      }`}
                    >
                      {item.num}
                    </button>
                  );
                })}
              </div>

              {/* Sector Command List */}
              <div className="space-y-2">
                <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00E5FF]">
                  ORBITAL COMMAND // SELECT SECTOR
                </div>
                {RESUME_DATA.navigation.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setHoveredSector(item.id)}
                      onMouseLeave={() => setHoveredSector(null)}
                      onClick={() => {
                        onNavigate(item.id);
                        setDialOpen(false);
                      }}
                      data-cursor="GOTO"
                      className={`group flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                        isActive
                          ? 'border-[#00E5FF]/55 bg-[#00E5FF]/10'
                          : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-semibold text-[#00E5FF]">
                          {item.num}
                        </span>
                        <span className="font-display text-lg font-bold tracking-tight text-white">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-400 group-hover:text-[#00E5FF]">
                        {item.telemetry}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
