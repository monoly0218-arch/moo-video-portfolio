import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, X } from 'lucide-react';
import { ALL_PLAYABLE_WORKS, VideoWork } from '../data/works';

interface CinemaModalProps {
  work: VideoWork | null;
  onClose: () => void;
  onSelectWork: (work: VideoWork) => void;
}

export const CinemaModal: React.FC<CinemaModalProps> = ({
  work,
  onClose,
  onSelectWork,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const currentIndex = work
    ? ALL_PLAYABLE_WORKS.findIndex((w) => w.id === work.id)
    : -1;

  const goPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx =
      (currentIndex - 1 + ALL_PLAYABLE_WORKS.length) % ALL_PLAYABLE_WORKS.length;
    onSelectWork(ALL_PLAYABLE_WORKS[prevIdx]);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % ALL_PLAYABLE_WORKS.length;
    onSelectWork(ALL_PLAYABLE_WORKS[nextIdx]);
  };

  useEffect(() => {
    if (!work) return;
    setLoading(true);
    setLoadError(false);

    const v = videoRef.current;
    if (v && work.video) {
      v.load();
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If browser blocks unmuted autoplay, leave controls ready cleanly
        });
      }
    }
  }, [work?.id, work?.video]);

  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [work, currentIndex]);

  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[24px] border border-white/12 bg-[#101215] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="truncate text-[15px] font-normal tracking-[-0.01em] text-white">
              {work.title}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {work.video && (
              <a
                href={work.video}
                target="_blank"
                rel="noreferrer"
                title="新标签页直接打开视频"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={goPrev}
              aria-label="上一部"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="下一部"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭"
              className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Media stage with explicit buffering/error feedback */}
        <div className="relative flex flex-1 items-center justify-center bg-black px-3 py-4 sm:px-6">
          {loading && !loadError && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/40">
              <Loader2 className="h-7 w-7 animate-spin text-[#d4ff33]" />
              <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white/70">
                LOADING VIDEO...
              </span>
            </div>
          )}

          {loadError ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-[14px] text-white/75">视频加载受阻，请点击直接打开原片：</p>
              {work.video && (
                <a
                  href={work.video}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech rounded-full bg-[#d4ff33] px-5 py-2 text-[12px] text-[#070809]"
                >
                  直接打开视频
                </a>
              )}
            </div>
          ) : (
            <video
              ref={videoRef}
              key={work.video}
              poster={work.poster}
              preload="auto"
              controls
              autoPlay
              playsInline
              onLoadedData={() => setLoading(false)}
              onCanPlay={() => setLoading(false)}
              onPlaying={() => setLoading(false)}
              onError={() => {
                setLoading(false);
                setLoadError(true);
              }}
              className="max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain shadow-lg"
            >
              <source src={work.video} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Minimal caption footer */}
        <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 text-[12px] font-normal text-white/60 sm:px-7">
          <span>{work.cityOrBrand}</span>
          <span className="font-mono-tech tabular-nums">{work.duration}</span>
        </div>
      </div>
    </div>
  );
};
