import { useEffect, useState } from 'react';
import { RESUME_DATA } from '../data/resume';

export function useActiveSection(): { activeId: string; scrollProgress: number } {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const sectionIds = RESUME_DATA.navigation.map((n) => n.id);
    let rafPending = false;

    const evaluateSections = () => {
      rafPending = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      // If near the very bottom, activate Contact
      if (docHeight > 0 && scrollY >= docHeight - 60) {
        setActiveId('contact');
        return;
      }

      // Use viewport-relative getBoundingClientRect() so nested offsetParent never skews position
      const triggerY = window.innerHeight * 0.36;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 80) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const scheduleEval = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(evaluateSections);
    };

    evaluateSections();
    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
    };
  }, []);

  return { activeId, scrollProgress };
}
