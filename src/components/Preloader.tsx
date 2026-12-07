import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState<number>(reducedMotion ? 100 : 0);
  const [visible, setVisible] = useState<boolean>(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070B] px-6"
          aria-hidden="true"
        >
          <div className="bg-telemetry-grid absolute inset-0 opacity-40" />

          <div className="relative flex w-full max-w-md flex-col items-center">
            {/* Orbital calibration rings */}
            <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border border-[#00E5FF]/35 border-t-[#00E5FF]" />
              <div
                className="absolute inset-3 rounded-full border border-[#2563EB]/40 border-b-[#7C3AED]"
                style={{ animation: 'spin 2.2s linear infinite reverse' }}
              />
              <span className="font-mono text-sm font-semibold tracking-widest text-[#00E5FF]">
                {String(progress).padStart(3, '0')}
              </span>
            </div>

            <div className="mb-3 flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
              <span>NHSC // TELEMETRY INIT</span>
              <span className="text-[#00E5FF]">{progress < 100 ? 'CALIBRATING' : 'READY'}</span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#2563EB] via-[#00E5FF] to-[#7C3AED] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex w-full justify-between font-mono text-[10px] tracking-[0.18em] text-slate-500">
              <span>VIT-AP // CSE 9.0</span>
              <span>ORBITAL WEBGL</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
