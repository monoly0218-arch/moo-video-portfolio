import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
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
    <div className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <main>
        <HeroSection onSelectWork={setActiveWork} />
        <ProjectRowsSection onSelectWork={setActiveWork} />
      </main>

      {/* Closing Full-Width Editorial Contact Section (matching BV1cME46tEwD t=15s) */}
      <footer
        id="contact"
        className="ambient-glow relative border-t border-white/[0.08] bg-[#070809] py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-[1360px] items-end gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[12px] tracking-[0.18em] uppercase text-white/45">
              CONTACT
            </p>
            <h2 className="font-display mt-4 text-[42px] font-medium leading-[1.02] tracking-[-0.03em] uppercase text-white sm:text-[64px]">
              LET&apos;S BUILD
              <br />
              BETTER VISUAL
              <br />
              <span className="inline-flex items-center gap-3">
                STORIES
                <ArrowDownRight className="h-10 w-10 text-[#d4ff33] sm:h-12 sm:w-12" />
              </span>
            </h2>
            <div className="mt-8">
              <span className="font-display inline-flex items-center rounded-full bg-[#d4ff33] px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#070809]">
                MOO · 2026
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-white/10 bg-[#111315]/85 p-7 backdrop-blur-xl sm:p-8">
              <div className="font-display text-[11px] tracking-[0.18em] uppercase text-[#d4ff33]">
                DIRECT CONTACT
              </div>
              <dl className="mt-6 space-y-4 text-[14px]">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <dt className="text-white/45">Role</dt>
                  <dd className="text-white">Commercial Film &amp; AIGC Director</dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <dt className="text-white/45">Email</dt>
                  <dd className="text-white">1346079193@qq.com</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-white/45">Base</dt>
                  <dd className="text-white">China · Remote Worldwide</dd>
                </div>
              </dl>
            </div>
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
