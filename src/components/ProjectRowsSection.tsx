import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  DJXG_MAIN,
  FOSHAN_MAIN,
  NANJING_SERIES,
  RIO_MAIN,
  SHANGHAI_SERIES,
  SLS_MAIN,
  VideoWork,
} from '../data/works';
import { VideoCardMedia } from './VideoCardMedia';

gsap.registerPlugin(ScrollTrigger);

interface ProjectRowsSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

interface SingleFilmRowProps {
  work: VideoWork;
  reverse?: boolean;
  onSelectWork: (work: VideoWork) => void;
}

const SingleFilmRow: React.FC<SingleFilmRowProps> = ({
  work,
  reverse = false,
  onSelectWork,
}) => {
  const isLandscape = work.aspect === 'landscape';

  return (
    <div className="grid items-center gap-8 border-t border-white/[0.08] py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
      <div
        className={`${
          isLandscape ? 'lg:col-span-8' : 'lg:col-span-5'
        } ${reverse ? 'lg:order-2' : ''}`}
      >
        <button
          type="button"
          onClick={() => onSelectWork(work)}
          className="cinema-card group block w-full cursor-pointer text-left focus:outline-none"
        >
          <VideoCardMedia
            poster={work.poster}
            preview={work.preview}
            alt={work.title}
            aspectClass={isLandscape ? 'aspect-[16/9]' : 'aspect-[3/4]'}
            duration={work.duration}
          />
        </button>
      </div>

      <div
        className={`${
          isLandscape ? 'lg:col-span-4' : 'lg:col-span-7'
        } ${reverse ? 'lg:order-1' : ''}`}
      >
        <div className="font-mono-tech flex items-center gap-3 text-[12px] tracking-[0.18em] uppercase">
          <span className="text-[#d4ff33]">[ {work.indexNo} / 06 ]</span>
          <span className="text-white/35">{work.year}</span>
        </div>

        <p className="font-display mt-4 text-[12px] font-normal tracking-[0.18em] uppercase text-white/45">
          {work.enTitle}
        </p>

        <h3 className="mt-2 text-[28px] font-normal leading-[1.2] tracking-[-0.02em] text-white sm:text-[38px]">
          {work.title}
        </h3>

        <p className="mt-2 text-[14px] font-normal text-white/50">
          {work.subtitle}
        </p>

        <p className="mt-5 max-w-[440px] text-[14px] font-normal leading-[1.75] text-white/65">
          {work.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-tech rounded border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[10px] tracking-wider uppercase text-white/65"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelectWork(work)}
          className="font-mono-tech mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase text-white transition-all hover:border-[#d4ff33] hover:bg-[#d4ff33] hover:text-[#070809]"
        >
          PLAY FILM · {work.duration}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

interface FourCardSeriesRowProps {
  id: string;
  indexNo: string;
  enTitle: string;
  zhTitle: string;
  works: VideoWork[];
  onSelectWork: (work: VideoWork) => void;
}

const FourCardSeriesRow: React.FC<FourCardSeriesRowProps> = ({
  id,
  indexNo,
  enTitle,
  zhTitle,
  works,
  onSelectWork,
}) => {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rowRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const cards = gsap.utils.toArray<HTMLElement>('.series3d-card', track);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: rowRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      tl.fromTo(
        track,
        { rotationX: 14, scale: 0.94, y: 20 },
        { rotationX: -10, scale: 1.01, y: -16 },
        0
      );

      cards.forEach((card, i) => {
        const isInner = i === 1 || i === 2;
        tl.fromTo(
          card,
          { z: isInner ? 32 : -38 },
          { z: isInner ? -18 : 24 },
          0
        );
      });
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id={id}
      ref={rowRef}
      className="border-t border-white/[0.08] py-14 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-tech flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-white/45">
            <span className="text-[#d4ff33]">[ {indexNo} / 06 ]</span>
            <span>{enTitle}</span>
          </div>
          <h3 className="mt-2 text-[26px] font-normal tracking-[-0.02em] text-white sm:text-[34px]">
            {zhTitle}
          </h3>
        </div>
        <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white/35">
          4 FILMS · MAIN + COUNTDOWNS
        </span>
      </div>

      <div className="scroll3d-stage py-1">
        <div
          ref={trackRef}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
          style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
        >
          {works.map((work) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onSelectWork(work)}
              className="series3d-card cinema-card group cursor-pointer text-left focus:outline-none"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <VideoCardMedia
                poster={work.poster}
                preview={work.preview}
                alt={work.title}
                aspectClass="aspect-[3/4]"
                duration={work.duration}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProjectRowsSection: React.FC<ProjectRowsSectionProps> = ({
  onSelectWork,
}) => {
  return (
    <div className="pixel-film-grid relative bg-[#070809]">
      {/* SECTION 1: SELECTED WORK — 4 single-film projects (1 film = 1 clean showcase) */}
      <section id="selected" className="mx-auto max-w-[1360px] px-5 pt-20 sm:px-10 sm:pt-28">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[52px]">
            SELECTED WORK
          </h2>
          <span className="font-mono-tech hidden text-[11px] tracking-[0.16em] uppercase text-white/35 sm:inline">
            REEL 01 — 04
          </span>
        </div>

        <SingleFilmRow work={FOSHAN_MAIN} onSelectWork={onSelectWork} />
        <SingleFilmRow work={SLS_MAIN} reverse onSelectWork={onSelectWork} />
        <SingleFilmRow work={RIO_MAIN} onSelectWork={onSelectWork} />
        <SingleFilmRow work={DJXG_MAIN} reverse onSelectWork={onSelectWork} />
      </section>

      {/* SECTION 2: SERIES — Multi-film campaigns (Nanjing & Shanghai) */}
      <section id="series" className="mx-auto max-w-[1360px] px-5 pt-16 pb-10 sm:px-10 sm:pt-24">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[52px]">
            SERIES
          </h2>
          <span className="font-mono-tech hidden text-[11px] tracking-[0.16em] uppercase text-white/35 sm:inline">
            REEL 05 — 06
          </span>
        </div>

        <FourCardSeriesRow
          id="nanjing"
          indexNo="05"
          enTitle="NANJING FERMENTATION FESTIVAL"
          zhTitle="江苏首届真香发酵节 · 南京"
          works={NANJING_SERIES}
          onSelectWork={onSelectWork}
        />

        <FourCardSeriesRow
          id="shanghai"
          indexNo="06"
          enTitle="SHANGHAI FERMENTATION FESTIVAL"
          zhTitle="久等了，发酵节 · 上海"
          works={SHANGHAI_SERIES}
          onSelectWork={onSelectWork}
        />
      </section>
    </div>
  );
};
