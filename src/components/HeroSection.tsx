import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import { FOSHAN_MAIN, HERO_DOCK_WORKS, VideoWork } from '../data/works';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onSelectWork: (work: VideoWork) => void;
  onNavigate: (selector: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSelectWork,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Crisp entry stagger
      gsap.from('.hero-in', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power3.out',
      });

      // Liquid scroll-linked Hero exit choreography (locked 1:1 to Lenis via scrub: true)
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (titleRef.current) {
        gsap.to(titleRef.current, {
          y: -64,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (dockRef.current) {
        const dockCards = gsap.utils.toArray<HTMLElement>('.hero-dock-card', dockRef.current);
        dockCards.forEach((card, i) => {
          const offset = (i - 2.5) * 10;
          gsap.to(card, {
            y: -26 - Math.abs(i - 2.5) * 8,
            x: offset,
            transformPerspective: 1400,
            rotationX: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-screen min-h-[760px] max-h-[980px] flex-col justify-between overflow-hidden bg-[#070809] pt-20 pb-7"
    >
      {/* Parallax atmospheric background video */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <video
          src="./media/previews/foshan-still-3.mp4"
          poster="./media/posters/hero-bg-clean.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full scale-105 object-cover opacity-42"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070809]/72 via-[#070809]/42 to-[#070809]" />
        <div className="ambient-glow absolute inset-0" />
      </div>

      {/* Main English Display Title Block */}
      <div
        ref={titleRef}
        className="relative z-10 mx-auto my-auto w-full max-w-[1360px] px-5 pt-8 pb-10 will-change-transform sm:px-10"
      >
        <div className="max-w-[820px]">
          <p className="hero-in font-mono-tech inline-flex items-center gap-2.5 text-[11px] tracking-[0.22em] uppercase text-[#d4ff33]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4ff33]" />
            VISUAL DIRECTOR · AIGC FILMMAKER
          </p>

          <h1 className="hero-in font-display mt-4 text-[56px] font-medium leading-[0.93] tracking-[-0.04em] text-white sm:text-[86px] lg:text-[112px]">
            <span className="text-[#d4ff33]">MOO</span>
            <br />
            <span>PORTFOLIO</span>
          </h1>

          <p className="hero-in mt-6 max-w-[460px] text-[15px] font-normal leading-[1.68] text-white/62 sm:text-[16px]">
            Commercial Film · Festival Campaigns · Brand Visuals.
            <br />
            用影像系统与 AI 工作流，让商业内容更有辨识度。
          </p>

          <div className="hero-in mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectWork(FOSHAN_MAIN)}
              className="font-mono-tech inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d4ff33] px-6 py-3 text-[12px] font-medium tracking-[0.1em] uppercase text-[#070809] shadow-[0_8px_30px_rgba(212,255,51,0.22)] transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Featured Film
            </button>

            <a
              href="#selected"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#selected');
              }}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[12px] tracking-[0.1em] uppercase text-white/85 transition-all hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
            >
              Selected Work
              <ArrowUpRight className="h-4 w-4 text-[#d4ff33]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 6-Project Visual Dock with scroll-fan depth */}
      <div
        ref={dockRef}
        className="hero-in relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-10"
      >
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {HERO_DOCK_WORKS.map((work, idx) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onSelectWork(work)}
              className="hero-dock-card group relative cursor-pointer overflow-hidden rounded-[15px] border border-white/12 bg-[#111315] text-left will-change-transform transition-all duration-400 hover:-translate-y-1.5 hover:border-[#d4ff33]/60 focus:outline-none"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={work.id === 'rio-main' ? './media/posters/rio-portrait.jpg' : work.poster}
                  alt={work.title}
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-2.5 pt-7 pb-2">
                <span className="truncate text-[11px] font-normal text-white/90">
                  {work.title}
                </span>
                <span className="font-mono-tech shrink-0 text-[9px] text-[#d4ff33]/85">
                  0{idx + 1}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
