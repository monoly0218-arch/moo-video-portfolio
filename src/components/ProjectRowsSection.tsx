import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  DJXG_CLIPS,
  FOSHAN_ROW_WORKS,
  HERO_WORK,
  NANJING_ROW_WORKS,
  RIO_LANDSCAPE_WORK,
  RIO_PORTRAIT_WORK,
  SHANGHAI_ROW_WORKS,
  SLS_MAIN_WORK,
  SLS_ROW_WORKS,
  VideoWork,
} from '../data/works';
import { VideoCardMedia } from './VideoCardMedia';

gsap.registerPlugin(ScrollTrigger);

interface ProjectRowsSectionProps {
  onSelectWork: (work: VideoWork) => void;
}

interface RowHeaderProps {
  index: string;
  title: string;
  meta: string;
  countLabel: string;
  primaryAction?: { label: string; onClick: () => void };
}

const RowHeader: React.FC<RowHeaderProps> = ({
  index,
  title,
  meta,
  countLabel,
  primaryAction,
}) => (
  <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
    <div>
      <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#86868b]">
        <span>{index}</span>
        <span className="h-3 w-[1px] bg-black/15" />
        <span>{meta}</span>
      </div>
      <h2 className="mt-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#1d1d1f] sm:text-[42px]">
        {title}
      </h2>
    </div>

    <div className="flex items-center gap-3">
      <span className="text-[13px] font-medium text-[#6e6e73]">
        {countLabel}
      </span>
      {primaryAction && (
        <button
          type="button"
          onClick={primaryAction.onClick}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1d1d1f] px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-[#333336] active:scale-[0.98]"
        >
          <Play className="h-3 w-3 fill-current" />
          {primaryAction.label}
        </button>
      )}
    </div>
  </div>
);

interface PortraitFourRowProps {
  id: string;
  index: string;
  title: string;
  meta: string;
  countLabel: string;
  works: VideoWork[];
  surface: 'white' | 'gray';
  primaryWork?: VideoWork;
  primaryLabel?: string;
  onSelectWork: (work: VideoWork) => void;
}

const PortraitFourRow: React.FC<PortraitFourRowProps> = ({
  id,
  index,
  title,
  meta,
  countLabel,
  works,
  surface,
  primaryWork,
  primaryLabel,
  onSelectWork,
}) => {
  const rowRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rowRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const cards = gsap.utils.toArray<HTMLElement>('.row3d-card', track);

      // Clean Scroll3DGrid perspective sweep for this single project row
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

      // Subtle symmetrical Z-depth arc (all cards stay level in one crisp row!)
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
      className={`border-t border-black/[0.06] py-18 sm:py-24 ${
        surface === 'gray' ? 'bg-[#f5f5f7]' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <RowHeader
          index={index}
          title={title}
          meta={meta}
          countLabel={countLabel}
          primaryAction={
            primaryWork && primaryLabel
              ? { label: primaryLabel, onClick: () => onSelectWork(primaryWork) }
              : undefined
          }
        />

        <div className="scroll3d-stage py-2">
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
                  {/* Pure frameless artwork at rest; clean glass caption on hover */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/26 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="truncate text-[14px] font-semibold tracking-[-0.01em] text-white">
                      {work.title}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-white/80">
                      {work.subtitle}
                    </div>
                  </div>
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
      {/* ROW 01: 佛山发酵节 (主片领衔 · 严格不含佛山倒计时) */}
      <PortraitFourRow
        id="foshan"
        index="01"
        title="好旺粮山发酵节"
        meta="佛山王府井 紫薇港·星街 · 2026.12"
        countLabel="旗舰主片 · 官方落版 + 精选 4K 剧照"
        works={FOSHAN_ROW_WORKS}
        surface="gray"
        primaryWork={HERO_WORK}
        primaryLabel="播放佛山主片"
        onSelectWork={onSelectWork}
      />

      {/* ROW 02: 南京发酵节 (1 主片 + 3 支味觉时钟倒计时) */}
      <PortraitFourRow
        id="nanjing"
        index="02"
        title="江苏首届真香发酵节"
        meta="南京金鹰世界 · 2026.10"
        countLabel="1 支主片 + 3 支倒计时（听 / 闻 / 看）"
        works={NANJING_ROW_WORKS}
        surface="white"
        primaryWork={NANJING_ROW_WORKS[0]}
        primaryLabel="播放南京主片"
        onSelectWork={onSelectWork}
      />

      {/* ROW 03: 上海发酵节 (1 主片 + 3 支明黄手绘倒计时) */}
      <PortraitFourRow
        id="shanghai"
        index="03"
        title="久等了，发酵节"
        meta="上海万象城九周年 · 2026.09"
        countLabel="1 支主片 + 3 支手绘倒计时"
        works={SHANGHAI_ROW_WORKS}
        surface="gray"
        primaryWork={SHANGHAI_ROW_WORKS[0]}
        primaryLabel="播放上海主片"
        onSelectWork={onSelectWork}
      />

      {/* ROW 04: 上粮山 · 上海首店开业预告 (克莱因蓝 4 幕一排) */}
      <PortraitFourRow
        id="sls"
        index="04"
        title="上粮山 · 上海首店开业预告"
        meta="上粮山上海首店 · 2026.12.31"
        countLabel="开业预告片 · 落版与亮灯四幕"
        works={SLS_ROW_WORKS}
        surface="white"
        primaryWork={SLS_MAIN_WORK}
        primaryLabel="播放开业预告"
        onSelectWork={onSelectWork}
      />

      {/* ROW 05: RIO 微醺小暖酒 (数学等高 16:9 + 3:4 双画幅一排) */}
      <section
        id="rio"
        ref={rioRef}
        className="border-t border-black/[0.06] bg-[#f5f5f7] py-18 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <RowHeader
            index="05"
            title="RIO 微醺小暖酒"
            meta="RIO 锐澳微醺 · 2026.10"
            countLabel="16:9 上市主片 + 3:4 竖版落版"
            primaryAction={{
              label: '播放上市主片',
              onClick: () => onSelectWork(RIO_LANDSCAPE_WORK),
            }}
          />

          <div className="scroll3d-stage py-2">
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
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/26 to-transparent px-5 pt-12 pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="text-[15px] font-semibold text-white">
                      {RIO_LANDSCAPE_WORK.title}
                    </div>
                    <div className="mt-0.5 text-[12px] text-white/80">
                      {RIO_LANDSCAPE_WORK.subtitle}
                    </div>
                  </div>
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
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/26 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="text-[14px] font-semibold text-white">
                      {RIO_PORTRAIT_WORK.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-white/80">
                      {RIO_PORTRAIT_WORK.subtitle}
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ROW 06: 大惊小怪 (7 支 16:9 奇幻微缩动画一排横展) */}
      <section
        id="djxg"
        ref={djxgRef}
        className="border-t border-black/[0.06] bg-white py-18 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#86868b]">
                <span>06</span>
                <span className="h-3 w-[1px] bg-black/15" />
                <span>原创 3D 奇幻微缩系列 · 2026</span>
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#1d1d1f] sm:text-[42px]">
                大惊小怪
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="mr-1 text-[13px] font-medium text-[#6e6e73]">
                7 支短片 · 左右滑动浏览
              </span>
              <button
                type="button"
                onClick={() => scrollDjxg(-1)}
                aria-label="向左滑动"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#1d1d1f] shadow-xs transition-colors hover:bg-[#e8e8ed]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollDjxg(1)}
                aria-label="向右滑动"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#1d1d1f] shadow-xs transition-colors hover:bg-[#e8e8ed]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="scroll3d-stage py-2">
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
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/72 via-black/26 to-transparent px-4 pt-10 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="truncate text-[14px] font-semibold text-white">
                          {clip.title}
                        </div>
                        <div className="mt-0.5 truncate text-[11px] text-white/80">
                          {clip.subtitle}
                        </div>
                      </div>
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
