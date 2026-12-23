import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectRowsSection } from './components/ProjectRowsSection';
import { CinemaModal } from './components/CinemaModal';
import { VideoWork } from './data/works';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeWork, setActiveWork] = useState<VideoWork | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeWork) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeWork]);

  return (
    <div className="relative min-h-screen bg-[#070809] text-white">
      {/* Subtle 35mm fine film grain texture across viewport */}
      <div className="film-grain-overlay" aria-hidden="true" />

      <Navbar />

      <main>
        <HeroSection onSelectWork={setActiveWork} />
        <ProjectRowsSection onSelectWork={setActiveWork} />
      </main>

      {/* Pure works-only film-credit closing bar (no bio/contact clutter) */}
      <footer className="border-t border-white/[0.08] bg-[#070809] py-12">
        <div className="font-mono-tech mx-auto flex max-w-[1360px] items-center justify-between px-5 text-[11px] tracking-[0.16em] uppercase text-white/35 sm:px-10">
          <span>MOO · SELECTED WORKS</span>
          <span>END OF REEL · 2026</span>
        </div>
      </footer>

      <CinemaModal
        work={activeWork}
        onClose={() => setActiveWork(null)}
        onSelectWork={setActiveWork}
      />
    </div>
  );
}

export default App;
