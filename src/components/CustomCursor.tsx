import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<{ active: boolean; label: string }>({ active: false, label: '' });
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState<boolean>(false);
  const [enabled, setEnabled] = useState<boolean>(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Instant 1:1 tracking for precision dot (zero lag)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button');
      const nextActive = Boolean(target);
      const nextLabel = target?.getAttribute('data-cursor') || '';

      if (
        nextActive !== stateRef.current.active ||
        nextLabel !== stateRef.current.label
      ) {
        stateRef.current = { active: nextActive, label: nextLabel };
        setActive(nextActive);
        setLabel(nextLabel);
      }
    };

    const animate = () => {
      // Snappy spring-like follow without CSS transition fighting transform
      ringX += (mouseX - ringX) * 0.42;
      ringY += (mouseY - ringY) * 0.42;

      if (Math.abs(mouseX - ringX) < 0.15) ringX = mouseX;
      if (Math.abs(mouseY - ringY) < 0.15) ringY = mouseY;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Instant 1:1 Precision Reticle Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] will-change-transform"
      />
      {/* Snappy Outer Telemetry Ring — NEVER transition transform */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border will-change-transform transition-[width,height,margin,border-color,background-color] duration-150 ease-out ${
          active
            ? '-ml-7 -mt-7 h-14 w-14 border-[#00E5FF]/90 bg-[#00E5FF]/12'
            : '-ml-4 -mt-4 h-8 w-8 border-white/30'
        }`}
      >
        {label && (
          <span className="font-mono text-[8px] font-semibold tracking-[0.18em] text-[#00E5FF]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
