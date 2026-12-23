import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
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
  const [showAltImage, setShowAltImage] = useState(false);

  useEffect(() => {
    setShowAltImage(false);
  }, [work?.id]);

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

  const isImage = work.mediaType === 'image' || !work.video;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#141416] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="truncate text-[16px] font-semibold tracking-[-0.01em] text-white">
              {work.title}
            </div>
            <div className="truncate text-[12px] text-white/60">
              {work.cityOrBrand} · {work.subtitle}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isImage && work.altPoster && (
              <div className="mr-2 inline-flex rounded-full bg-white/10 p-0.5 text-[12px]">
                <button
                  type="button"
                  onClick={() => setShowAltImage(false)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-medium transition-colors ${
                    !showAltImage
                      ? 'bg-white text-[#1d1d1f]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  贴瓶 KV
                </button>
                <button
                  type="button"
                  onClick={() => setShowAltImage(true)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-medium transition-colors ${
                    showAltImage
                      ? 'bg-white text-[#1d1d1f]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  纯底图
                </button>
              </div>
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

        {/* Media stage */}
        <div className="flex flex-1 items-center justify-center bg-black px-3 py-4 sm:px-6">
          {isImage ? (
            <img
              src={showAltImage && work.altPoster ? work.altPoster : work.poster}
              alt={work.title}
              className="max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain shadow-lg"
            />
          ) : (
            <video
              key={work.video}
              src={work.video}
              poster={work.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[68vh] w-auto max-w-full rounded-[14px] object-contain shadow-lg"
            />
          )}
        </div>

        {/* Minimal caption footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <p className="max-w-[660px] text-[13px] leading-[1.6] text-white/75">
            {work.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {work.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
