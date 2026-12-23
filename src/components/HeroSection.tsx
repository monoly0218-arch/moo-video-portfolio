import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { HERO_WORK, VideoWork } from '../data/works';

interface HeroSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectWork }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative bg-white pt-28 pb-16 sm:pt-36 sm:pb-22"
    >
      <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <h1 className="hero-reveal text-[44px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1d1d1f] sm:text-[64px] lg:text-[72px]">
          Moo
        </h1>

        <p className="hero-reveal mt-3 text-[21px] font-normal leading-[1.35] tracking-[-0.015em] text-[#6e6e73] sm:text-[26px]">
          视频作品集。
        </p>

        <div className="hero-reveal mt-5 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => onSelectWork(HERO_WORK)}
            className="inline-flex cursor-pointer items-center gap-0.5 text-[17px] font-normal text-[#0066cc] transition-opacity hover:underline"
          >
            观看主片
            <ChevronRight className="h-4 w-4 stroke-[1.75]" />
          </button>
        </div>
      </div>
    </section>
  );
};
