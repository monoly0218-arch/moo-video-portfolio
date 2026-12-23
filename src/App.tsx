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
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navbar />

      <main>
        <HeroSection onSelectWork={setActiveWork} />
        <ProjectRowsSection onSelectWork={setActiveWork} />
      </main>

      <footer className="border-t border-black/[0.06] bg-white py-10">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 text-[12px] font-normal text-[#86868b] sm:px-8">
          <span>Moo</span>
          <span>2026</span>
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
