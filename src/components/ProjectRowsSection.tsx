import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DJXG_SERIES,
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

// Single-film showcase matching BV1cME46tEwD t=210s (1 real film = 1 clean monumental card + crisp editorial column)
const SingleFilmRow: React.FC<SingleFilmRowProps> = ({
  work,
  reverse = false,
  onSelectWork,
}) => {
  const isLandscape = work.aspect === 'landscape';

  return (
    <div className="grid items-center gap-8 border-t border-white/[0.08] py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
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
        <div className="font-display text-[40px] font-medium leading-none tracking-[-0.04em] text-[#d4ff33] sm:text-[52px]">
          {work.indexNo}
        </div>

        <p className="font-display mt-4 text-[12px] font-normal tracking-[0.18em] uppercase text-white/45">
          {work.enTitle} · {work.year}
        </p>

        <h3 className="mt-2 text-[28px] font-normal leading-[1.2] tracking-[-0.02em] text-white sm:text-[38px]">
          {work.title}
        </h3>

        <p className="mt-2 text-[15px] font-normal text-white/55">
          {work.subtitle}
        </p>

        <p className="mt-5 max-w-[460px] text-[14px] font-normal leading-[1.7] text-white/65">
          {work.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-normal text-white/75"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelectWork(work)}
          className="font-display mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[12px] font-normal tracking-[0.1em] uppercase text-white transition-all hover:border-[#d4ff33] hover:bg-[#d4ff33] hover:text-[#070809]"
        >
          Play Film · {work.duration}
          <ArrowUpRight className="h-4 w-4" />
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

// Multi-film series row (only used when project truly has 4 films: Nanjing & Shanghai) with Scroll3DGrid depth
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
          <div className="font-display flex items-center gap-3 text-[12px] font-normal tracking-[0.18em] uppercase text-white/45">
            <span className="text-[#d4ff33]">{indexNo}</span>
            <span>{enTitle}</span>
          </div>
          <h3 className="mt-2 text-[26px] font-normal tracking-[-0.02em] text-white sm:text-[34px]">
            {zhTitle}
          </h3>
        </div>
        <span className="font-display text-[12px] tracking-[0.12em] uppercase text-white/45">
          4 FILMS · 1 MAIN + 3 COUNTDOWNS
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
  const djxgScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollDjxg = (dir: -1 | 1) => {
    if (!djxgScrollRef.current) return;
    djxgScrollRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-[#070809]">
      {/* SECTION 1: SELECTED WORK — Single-film projects (1 film = 1 clean showcase, zero fake duplicates!) */}
      <section id="selected" className="mx-auto max-w-[1360px] px-5 pt-20 sm:px-10 sm:pt-28">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[52px]">
            SELECTED WORK
          </h2>
          <span className="font-display hidden text-[12px] tracking-[0.16em] uppercase text-white/40 sm:inline">
            01 — 03 · FEATURED FILMS
          </span>
        </div>

        <SingleFilmRow work={FOSHAN_MAIN} onSelectWork={onSelectWork} />
        <SingleFilmRow work={SLS_MAIN} reverse onSelectWork={onSelectWork} />
        <SingleFilmRow work={RIO_MAIN} onSelectWork={onSelectWork} />
      </section>

      {/* SECTION 2: CAMPAIGN SERIES — Real multi-film rows */}
      <section id="series" className="mx-auto max-w-[1360px] px-5 pt-16 sm:px-10 sm:pt-24">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[52px]">
            SERIES
          </h2>
          <span className="font-display hidden text-[12px] tracking-[0.16em] uppercase text-white/40 sm:inline">
            04 — 06 · MULTI-FILM CAMPAIGNS
          </span>
        </div>

        <FourCardSeriesRow
          id="nanjing"
          indexNo="04"
          enTitle="NANJING FERMENTATION FESTIVAL"
          zhTitle="江苏首届真香发酵节 · 南京"
          works={NANJING_SERIES}
          onSelectWork={onSelectWork}
        />

        <FourCardSeriesRow
          id="shanghai"
          indexNo="05"
          enTitle="SHANGHAI FERMENTATION FESTIVAL"
          zhTitle="久等了，发酵节 · 上海"
          works={SHANGHAI_SERIES}
          onSelectWork={onSelectWork}
        />

        {/* 06: 大惊小怪 (7 real 16:9 clips in one clean horizontal row) */}
        <div id="djxg" className="border-t border-white/[0.08] py-14 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-display flex items-center gap-3 text-[12px] font-normal tracking-[0.18em] uppercase text-white/45">
                <span className="text-[#d4ff33]">06</span>
                <span>MINIATURE FANTASY REEL</span>
              </div>
              <h3 className="mt-2 text-[26px] font-normal tracking-[-0.02em] text-white sm:text-[34px]">
                大惊小怪
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollDjxg(-1)}
                aria-label="Prev"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#d4ff33] hover:text-[#d4ff33]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollDjxg(1)}
                aria-label="Next"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#d4ff33] hover:text-[#d4ff33]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={djxgScrollRef}
            data-lenis-prevent
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {DJXG_SERIES.map((clip) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => onSelectWork(clip)}
                className="cinema-card group w-[300px] shrink-0 snap-start cursor-pointer text-left focus:outline-none sm:w-[360px]"
              >
                <VideoCardMedia
                  poster={clip.poster}
                  preview={clip.preview}
                  alt={clip.title}
                  aspectClass="aspect-[16/9]"
                  duration={clip.duration}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
