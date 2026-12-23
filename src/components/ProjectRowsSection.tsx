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
  id: string;
  work: VideoWork;
  reverse?: boolean;
  onSelectWork: (work: VideoWork) => void;
}

// Single-film showcase with Codrops Scroll3DGrid dual-layer parallax (3D frame tilt + inner counter-scale) + smooth text cadence
const SingleFilmRow: React.FC<SingleFilmRowProps> = ({
  id,
  work,
  reverse = false,
  onSelectWork,
}) => {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const isLandscape = work.aspect === 'landscape';

  useEffect(() => {
    if (!rowRef.current) return;
    const ctx = gsap.context(() => {
      // 1. Outer 3D perspective glide (scrub: true locked directly to Lenis for butter-smooth 120fps motion)
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          {
            transformPerspective: 1600,
            rotationX: 11,
            rotationY: reverse ? -6 : 6,
            scale: 0.93,
            y: 36,
          },
          {
            transformPerspective: 1600,
            rotationX: -7,
            rotationY: reverse ? 3 : -3,
            scale: 1.01,
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // 2. Subtle inner media counter-zoom (preserves edge text on 落版 posters!)
        const inner = cardRef.current.querySelector('.scroll3d-inner-media');
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.08, yPercent: -2 },
            {
              scale: 1.0,
              yPercent: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: rowRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      // 3. Staggered editorial copy entrance
      if (copyRef.current) {
        const lines = copyRef.current.querySelectorAll('.copy-stagger');
        gsap.fromTo(
          lines,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.065,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, rowRef);

    return () => ctx.revert();
  }, [reverse]);

  return (
    <div
      id={id}
      ref={rowRef}
      className="grid items-center gap-9 border-t border-white/[0.08] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
    >
      <div
        className={`${
          isLandscape ? 'lg:col-span-8' : 'lg:col-span-5'
        } ${reverse ? 'lg:order-2' : ''}`}
      >
        <div className="viewfinder-frame">
          <button
            ref={cardRef}
            type="button"
            data-work-id={work.id}
            onClick={() => onSelectWork(work)}
            className="cinema-card group relative z-10 block w-full cursor-pointer text-left focus:outline-none"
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
      </div>

      <div
        ref={copyRef}
        className={`${
          isLandscape ? 'lg:col-span-4' : 'lg:col-span-7'
        } ${reverse ? 'lg:order-1' : ''}`}
      >
        <div className="copy-stagger font-mono-tech flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase">
          <span className="rounded bg-[#d4ff33]/12 px-2 py-0.5 text-[#d4ff33]">
            {work.indexNo} / 06
          </span>
          <span className="h-[1px] w-6 bg-white/15" />
          <span className="text-white/40">{work.year}</span>
        </div>

        <p className="copy-stagger font-display mt-4 text-[12px] font-normal tracking-[0.18em] uppercase text-white/42">
          {work.enTitle}
        </p>

        <h3 className="copy-stagger mt-2 text-[30px] font-normal leading-[1.18] tracking-[-0.025em] text-white sm:text-[42px]">
          {work.title}
        </h3>

        <p className="copy-stagger mt-2 text-[14px] font-normal text-white/50">
          {work.subtitle}
        </p>

        <p className="copy-stagger mt-5 max-w-[440px] text-[14px] font-normal leading-[1.78] text-white/65">
          {work.description}
        </p>

        <div className="copy-stagger mt-6 flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-tech rounded border border-white/10 bg-white/[0.025] px-2.5 py-1 text-[10px] tracking-wider uppercase text-white/65"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="copy-stagger mt-8">
          <button
            type="button"
            onClick={() => onSelectWork(work)}
            className="font-mono-tech inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.02] px-5.5 py-2.5 text-[11px] tracking-[0.14em] uppercase text-white transition-all duration-300 hover:border-[#d4ff33] hover:bg-[#d4ff33] hover:text-[#070809]"
          >
            PLAY FILM · {work.duration}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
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

// Codrops Scroll3DGrid-inspired 4-card series row: outer 3D fan + inner counter-scale + zero negative Z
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
  const headRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rowRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      if (headRef.current) {
        gsap.fromTo(
          headRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.series3d-card', trackRef.current!);

      // Pure 2D GPU y/scale wave (zero 3D rotateX/rotateY on clickable cards -> 100% WebKit/Safari/Chrome click-safe!)
      const yWaveStart = [36, 14, 14, 36];
      const yWaveEnd = [-24, -8, -8, -24];

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            scale: i === 1 || i === 2 ? 0.99 : 0.95,
            y: yWaveStart[i % 4],
          },
          {
            scale: 1.0,
            y: yWaveEnd[i % 4],
            ease: 'none',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        // Subtle inner counter-zoom so 落版 edge typography stays 100% unclipped
        const inner = card.querySelector('.scroll3d-inner-media');
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 1.05, yPercent: -1.5 },
            {
              scale: 1.0,
              yPercent: 1.5,
              ease: 'none',
              scrollTrigger: {
                trigger: rowRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id={id}
      ref={rowRef}
      className="border-t border-white/[0.08] py-16 lg:py-24"
    >
      <div
        ref={headRef}
        className="mb-10 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <div className="font-mono-tech flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-white/45">
            <span className="rounded bg-[#d4ff33]/12 px-2 py-0.5 text-[#d4ff33]">
              {indexNo} / 06
            </span>
            <span>{enTitle}</span>
          </div>
          <h3 className="mt-2.5 text-[28px] font-normal tracking-[-0.02em] text-white sm:text-[38px]">
            {zhTitle}
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono-tech hidden text-[11px] tracking-[0.14em] uppercase text-white/35 sm:inline">
            4 FILMS · MAIN + COUNTDOWNS
          </span>
          <button
            type="button"
            onClick={() => onSelectWork(works[0])}
            className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.03] px-4 py-2 text-[11px] tracking-[0.12em] uppercase text-white transition-all hover:border-[#d4ff33] hover:bg-[#d4ff33] hover:text-[#070809]"
          >
            PLAY MAIN FILM
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative py-2">
        <div
          ref={trackRef}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {works.map((work) => (
            <div
              key={work.id}
              role="button"
              tabIndex={0}
              data-work-id={work.id}
              onClick={() => onSelectWork(work)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectWork(work);
                }
              }}
              className="series3d-card cinema-card group relative z-10 cursor-pointer text-left focus:outline-none"
            >
              <VideoCardMedia
                poster={work.poster}
                preview={work.preview}
                alt={work.title}
                aspectClass="aspect-[3/4]"
                duration={work.duration}
              />
            </div>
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
      {/* SECTION 1: SELECTED WORK — 4 single-film showcases */}
      <section id="selected" className="mx-auto max-w-[1360px] px-5 pt-24 sm:px-10 sm:pt-32">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#d4ff33]">
              CURATED ARCHIVE
            </p>
            <h2 className="font-display mt-2 text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[54px]">
              SELECTED WORK
            </h2>
          </div>
          <span className="font-mono-tech hidden text-[11px] tracking-[0.16em] uppercase text-white/35 sm:inline">
            REEL 01 — 04
          </span>
        </div>

        <SingleFilmRow id="work-01" work={FOSHAN_MAIN} onSelectWork={onSelectWork} />
        <SingleFilmRow id="work-02" work={SLS_MAIN} reverse onSelectWork={onSelectWork} />
        <SingleFilmRow id="work-03" work={RIO_MAIN} onSelectWork={onSelectWork} />
        <SingleFilmRow id="work-04" work={DJXG_MAIN} reverse onSelectWork={onSelectWork} />
      </section>

      {/* SECTION 2: SERIES — Multi-film campaigns with Scroll3DGrid fan choreography */}
      <section id="series" className="mx-auto max-w-[1360px] px-5 pt-20 pb-14 sm:px-10 sm:pt-28">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#d4ff33]">
              MULTI-FILM CAMPAIGNS
            </p>
            <h2 className="font-display mt-2 text-[36px] font-medium tracking-[-0.03em] uppercase text-white sm:text-[54px]">
              SERIES
            </h2>
          </div>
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
