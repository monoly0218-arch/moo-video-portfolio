import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DJXG_CLIPS,
  FOSHAN_ROW_WORKS,
  NANJING_ROW_WORKS,
  RIO_LANDSCAPE_WORK,
  RIO_PORTRAIT_WORK,
  SHANGHAI_ROW_WORKS,
  SLS_ROW_WORKS,
  VideoWork,
} from '../data/works';
import { VideoCardMedia } from './VideoCardMedia';

gsap.registerPlugin(ScrollTrigger);

interface ProjectRowsSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

interface AppleRowTitleProps {
  lead: string;
  accent: string;
  rightSlot?: React.ReactNode;
}

const AppleRowTitle: React.FC<AppleRowTitleProps> = ({
  lead,
  accent,
  rightSlot,
}) => (
  <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
    <h2 className="text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-[#1d1d1f] sm:text-[34px]">
      <span>{lead}</span>
      <span className="text-[#6e6e73]">{accent}</span>
    </h2>
    {rightSlot}
  </div>
);

interface PortraitFourRowProps {
  id: string;
  lead: string;
  accent: string;
  works: VideoWork[];
  surface: 'white' | 'gray';
  onSelectWork: (work: VideoWork) => void;
}

const PortraitFourRow: React.FC<PortraitFourRowProps> = ({
  id,
  lead,
  accent,
  works,
  surface,
  onSelectWork,
}) => {
  const rowRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rowRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const cards = gsap.utils.toArray<HTMLElement>('.row3d-card', track);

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
        { rotationX: 16, scale: 0.94, y: 24 },
        { rotationX: -12, scale: 1.01, y: -18 },
        0
      );

      cards.forEach((card, i) => {
        const isInner = i === 1 || i === 2;
        tl.fromTo(
          card,
          { z: isInner ? 36 : -44 },
          { z: isInner ? -20 : 28 },
          0
        );
      });
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={rowRef}
      className={`border-t border-black/[0.05] py-16 sm:py-22 ${
        surface === 'gray' ? 'bg-[#f5f5f7]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <AppleRowTitle lead={lead} accent={accent} />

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
                className="row3d-card group cursor-pointer text-left focus:outline-none"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
              >
                <div className="scroll3d-card-inner relative">
                  <VideoCardMedia
                    poster={work.poster}
                    preview={work.preview}
                    alt={work.title}
                    aspectClass="aspect-[3/4]"
                    duration={work.duration}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProjectRowsSection: React.FC<ProjectRowsSectionProps> = ({
  onSelectWork,
}) => {
  const rioRef = useRef<HTMLElement | null>(null);
  const rioTrackRef = useRef<HTMLDivElement | null>(null);
  const djxgRef = useRef<HTMLElement | null>(null);
  const djxgTrackRef = useRef<HTMLDivElement | null>(null);
  const djxgScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (rioRef.current && rioTrackRef.current) {
        gsap.fromTo(
          rioTrackRef.current,
          { rotationX: 14, scale: 0.95, y: 20 },
          {
            rotationX: -10,
            scale: 1.01,
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: rioRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      if (djxgRef.current && djxgTrackRef.current) {
        gsap.fromTo(
          djxgTrackRef.current,
          { rotationX: 14, scale: 0.95, y: 20 },
          {
            rotationX: -10,
            scale: 1.01,
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: djxgRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const scrollDjxg = (dir: -1 | 1) => {
    if (!djxgScrollRef.current) return;
    djxgScrollRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 佛山 */}
      <PortraitFourRow
        id="foshan"
        lead="好旺粮山发酵节。"
        accent="佛山。"
        works={FOSHAN_ROW_WORKS}
        surface="gray"
        onSelectWork={onSelectWork}
      />

      {/* 南京 */}
      <PortraitFourRow
        id="nanjing"
        lead="真香发酵节。"
        accent="南京。"
        works={NANJING_ROW_WORKS}
        surface="white"
        onSelectWork={onSelectWork}
      />

      {/* 上海 */}
      <PortraitFourRow
        id="shanghai"
        lead="久等了，发酵节。"
        accent="上海。"
        works={SHANGHAI_ROW_WORKS}
        surface="gray"
        onSelectWork={onSelectWork}
      />

      {/* 上粮山 */}
      <PortraitFourRow
        id="sls"
        lead="上粮山。"
        accent="上海首店。"
        works={SLS_ROW_WORKS}
        surface="white"
        onSelectWork={onSelectWork}
      />

      {/* RIO */}
      <section
        id="rio"
        ref={rioRef}
        className="border-t border-black/[0.05] bg-[#f5f5f7] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <AppleRowTitle lead="RIO 小暖酒。" accent="暖冬上市。" />

          <div className="scroll3d-stage py-1">
            <div
              ref={rioTrackRef}
              className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1.7778fr_0.75fr]"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <button
                type="button"
                onClick={() => onSelectWork(RIO_LANDSCAPE_WORK)}
                className="group cursor-pointer text-left focus:outline-none"
              >
                <div className="scroll3d-card-inner relative">
                  <VideoCardMedia
                    poster={RIO_LANDSCAPE_WORK.poster}
                    preview={RIO_LANDSCAPE_WORK.preview}
                    alt={RIO_LANDSCAPE_WORK.title}
                    aspectClass="aspect-[16/9]"
                    duration={RIO_LANDSCAPE_WORK.duration}
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectWork(RIO_PORTRAIT_WORK)}
                className="group cursor-pointer text-left focus:outline-none"
              >
                <div className="scroll3d-card-inner relative">
                  <VideoCardMedia
                    poster={RIO_PORTRAIT_WORK.poster}
                    preview={RIO_PORTRAIT_WORK.preview}
                    alt={RIO_PORTRAIT_WORK.title}
                    aspectClass="aspect-[3/4]"
                    duration={RIO_PORTRAIT_WORK.duration}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 大惊小怪 */}
      <section
        id="djxg"
        ref={djxgRef}
        className="border-t border-black/[0.05] bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <AppleRowTitle
            lead="大惊小怪。"
            accent="微缩奇幻。"
            rightSlot={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollDjxg(-1)}
                  aria-label="向左"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#d2d2d7]"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollDjxg(1)}
                  aria-label="向右"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f] transition-colors hover:bg-[#d2d2d7]"
                >
                  <ChevronRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>
            }
          />

          <div className="scroll3d-stage py-1">
            <div
              ref={djxgTrackRef}
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <div
                ref={djxgScrollRef}
                data-lenis-prevent
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {DJXG_CLIPS.map((clip) => (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => onSelectWork(clip)}
                    className="group w-[300px] shrink-0 snap-start cursor-pointer text-left focus:outline-none sm:w-[360px]"
                  >
                    <div className="scroll3d-card-inner relative">
                      <VideoCardMedia
                        poster={clip.poster}
                        preview={clip.preview}
                        alt={clip.title}
                        aspectClass="aspect-[16/9]"
                        duration={clip.duration}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
