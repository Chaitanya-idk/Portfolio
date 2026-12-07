import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { OrbitalNav } from './components/OrbitalNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { ExperienceAchievementsSection } from './components/ExperienceAchievementsSection';
import { ContactSection } from './components/ContactSection';
import { useActiveSection } from './hooks/useActiveSection';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { TelemetryProvider } from './context/TelemetryContext';

gsap.registerPlugin(ScrollTrigger);

const SpaceTelemetryScene = React.lazy(() =>
  import('./components/SpaceTelemetryScene').then((m) => ({ default: m.SpaceTelemetryScene }))
);

const SectorBridge: React.FC<{ from: string; to: string }> = ({ from, to }) => (
  <div className="mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12 xl:px-16" aria-hidden="true">
    <div className="flex items-center gap-4">
      <span className="font-mono text-[9px] tracking-[0.24em] text-slate-500">
        {from} → {to}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-[#00E5FF]/35 via-white/10 to-transparent" />
    </div>
  </div>
);

export function App() {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const { activeId, scrollProgress } = useActiveSection();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return (
    <TelemetryProvider>
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#05070B] text-[#F1F5F9]">
        <Preloader onComplete={() => setReady(true)} />
        <CustomCursor />

        <Suspense
          fallback={
            <div
              className="bg-telemetry-grid fixed inset-0 -z-10 bg-[#05070B]"
              aria-hidden="true"
            />
          }
        >
          <SpaceTelemetryScene />
        </Suspense>

        <OrbitalNav
          activeId={activeId}
          scrollProgress={scrollProgress}
          onNavigate={handleNavigate}
        />

        <main className="w-full">
          <HeroSection ready={ready} onExploreWork={() => handleNavigate('projects')} />
          <SectorBridge from="01 LAUNCHPAD" to="02 DOSSIER" />
          <AboutSection />
          <SectorBridge from="02 DOSSIER" to="03 HANGAR" />
          <ProjectsSection />
          <SectorBridge from="03 HANGAR" to="04 ARSENAL" />
          <TechStackSection />
          <SectorBridge from="04 ARSENAL" to="05 FLIGHT LOG" />
          <ExperienceAchievementsSection />
        </main>

        <ContactSection onBackToTop={handleBackToTop} />
      </div>
    </TelemetryProvider>
  );
}

export default App;
