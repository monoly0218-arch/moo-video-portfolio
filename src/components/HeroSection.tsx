import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Play } from 'lucide-react';
import { HERO_WORK, VideoWork } from '../data/works';

interface HeroSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectWork }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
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
      className="relative bg-white pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      <div className="mx-auto max-w-[960px] px-5 text-center sm:px-8">
        <p className="hero-reveal mb-4 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#86868b]">
          Moo · Video Portfolio
        </p>

        <h1 className="hero-reveal text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#1d1d1f] sm:text-[54px] lg:text-[66px]">
          商业影像与 AIGC 作品集
        </h1>

        <p className="hero-reveal mx-auto mt-5 max-w-[580px] text-[18px] leading-[1.55] text-[#6e6e73] sm:text-[21px]">
          一项目一排 · 三城发酵节、上粮山上海首店、RIO 小暖酒与《大惊小怪》。
        </p>

        <div className="hero-reveal mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onSelectWork(HERO_WORK)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-[15px] font-medium text-white shadow-sm transition-all hover:bg-[#333336] active:scale-[0.98]"
          >
            <Play className="h-4 w-4 fill-current" />
            播放主片 · 佛山发酵节
          </button>
          <a
            href="#foshan"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-6 py-3 text-[15px] font-medium text-[#1d1d1f] transition-all hover:bg-[#f5f5f7]"
          >
            向下浏览
            <ArrowDown className="h-4 w-4 text-[#6e6e73]" />
          </a>
        </div>
      </div>
    </section>
  );
};
