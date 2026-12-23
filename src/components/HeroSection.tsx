import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Play } from 'lucide-react';
import { FOSHAN_MAIN, HERO_DOCK_WORKS, VideoWork } from '../data/works';

interface HeroSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectWork }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-in', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-screen min-h-[760px] max-h-[980px] flex-col justify-between overflow-hidden bg-[#070809] pt-20 pb-7"
    >
      {/* Full-bleed atmospheric background video (text-free fireworks) + dark vignette */}
      <div className="pointer-events-none absolute inset-0">
        <video
          src="./media/previews/foshan-still-3.mp4"
          poster="./media/posters/hero-bg-clean.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full scale-105 object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070809]/70 via-[#070809]/45 to-[#070809]" />
        <div className="ambient-glow absolute inset-0" />
      </div>

      {/* Main English Display Title Block (inspired by XIAOYANG PORTFOLIO hero) */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1360px] px-5 pt-10 pb-12 sm:px-10">
        <div className="max-w-[820px]">
          <p className="hero-in font-display text-[12px] font-normal tracking-[0.22em] uppercase text-[#d4ff33]">
            VISUAL DIRECTOR · AIGC FILMMAKER
          </p>

          <h1 className="hero-in font-display mt-4 text-[56px] font-medium leading-[0.94] tracking-[-0.04em] text-white sm:text-[84px] lg:text-[108px]">
            <span className="text-[#d4ff33]">MOO</span>
            <br />
            <span>PORTFOLIO</span>
          </h1>

          <p className="hero-in mt-6 max-w-[460px] text-[15px] font-normal leading-[1.65] text-white/65 sm:text-[17px]">
            Commercial Film · Festival Campaigns · Brand Visuals.
            <br />
            用影像系统与 AI 工作流，让商业内容更有辨识度。
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectWork(FOSHAN_MAIN)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d4ff33] px-6 py-3 text-[13px] font-medium tracking-[0.06em] uppercase text-[#070809] transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Featured Film
            </button>

            <a
              href="#selected"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[13px] font-normal tracking-[0.06em] uppercase text-white/85 transition-colors hover:border-white/35 hover:text-white"
            >
              Selected Work
              <ArrowUpRight className="h-4 w-4 text-[#d4ff33]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 6-Project Visual Dock (exact BV1cME46tEwD bottom showcase strip, 1 card per project) */}
      <div className="hero-in relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-10">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {HERO_DOCK_WORKS.map((work) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onSelectWork(work)}
              className="group relative cursor-pointer overflow-hidden rounded-[16px] border border-white/10 bg-[#111315] text-left transition-all duration-400 hover:-translate-y-1.5 hover:border-[#d4ff33]/55 focus:outline-none"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={work.id === 'rio-main' ? './media/posters/rio-portrait.jpg' : work.poster}
                  alt={work.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-2.5 pt-6 pb-2">
                <div className="truncate text-[11px] font-normal text-white/90">
                  {work.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
