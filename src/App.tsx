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

const CHAPTERS = [
  { id: '#hero', code: '00', label: 'TOP' },
  { id: '#work-01', code: '01', label: '佛山' },
  { id: '#work-02', code: '02', label: '上粮山' },
  { id: '#work-03', code: '03', label: 'RIO' },
  { id: '#work-04', code: '04', label: '大惊小怪' },
  { id: '#nanjing', code: '05', label: '南京' },
  { id: '#shanghai', code: '06', label: '上海' },
];

export function App() {
  const [activeWork, setActiveWork] = useState<VideoWork | null>(null);
  const [activeChapter, setActiveChapter] = useState('#hero');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Tuned silky Lenis inertia (paired with scrub: true so zero double-lag!)
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Track active chapter for right-edge film index rail
    const triggers = CHAPTERS.map((ch) =>
      ScrollTrigger.create({
        trigger: ch.id,
        start: 'top 52%',
        end: 'bottom 52%',
        onEnter: () => setActiveChapter(ch.id),
        onEnterBack: () => setActiveChapter(ch.id),
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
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

  const handleNavigate = (selector: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, {
        offset: -48,
        duration: 1.3,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070809] text-white">
      {/* Subtle 35mm fine analog film grain texture */}
      <div className="film-grain-overlay" aria-hidden="true" />

      <Navbar onNavigate={handleNavigate} />

      {/* Right-edge floating film-index chapter rail (desktop only) */}
      <aside
        aria-label="Reel Index"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleNavigate(ch.id)}
              className="group flex cursor-pointer items-center gap-2 py-0.5 focus:outline-none"
            >
              <span
                className={`font-mono-tech text-[10px] tracking-[0.14em] transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 text-[#d4ff33] opacity-100'
                    : 'translate-x-1 text-white/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {ch.code} {ch.label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-[#d4ff33] shadow-[0_0_8px_rgba(212,255,51,0.7)]'
                    : 'w-2 bg-white/25 group-hover:w-3.5 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <main>
        <HeroSection
          onSelectWork={setActiveWork}
          onNavigate={handleNavigate}
        />
        <ProjectRowsSection onSelectWork={setActiveWork} />
      </main>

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
