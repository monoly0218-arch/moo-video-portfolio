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
      <Navbar onSelectWork={setActiveWork} />

      <main>
        <HeroSection onSelectWork={setActiveWork} />
        <ProjectRowsSection onSelectWork={setActiveWork} />
      </main>

      <footer className="border-t border-black/[0.06] bg-white py-14">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="text-[18px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              Moo<span className="text-[#86868b]">.</span>
            </div>
            <p className="mt-1 text-[13px] text-[#6e6e73]">
              商业影像 · AIGC 导演 · 声音与全流程视觉制作
            </p>
          </div>
          <div className="text-[12px] text-[#86868b]">
            © 2026 Moo Portfolio
          </div>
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
