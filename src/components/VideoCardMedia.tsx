import React, { useRef, useState } from 'react';
import { Maximize2, Play } from 'lucide-react';

interface VideoCardMediaProps {
  poster: string;
  preview?: string;
  mediaType?: 'video' | 'image';
  alt: string;
  aspectClass?: string;
  badge?: string;
  duration?: string;
  showPlayHint?: boolean;
  className?: string;
}

export const VideoCardMedia: React.FC<VideoCardMediaProps> = ({
  poster,
  preview,
  mediaType = 'video',
  alt,
  aspectClass = 'aspect-[3/4]',
  badge,
  duration,
  showPlayHint = true,
  className = '',
}) => {
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#ececef] ${aspectClass} ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <img
        src={poster}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {hovered && preview && mediaType === 'video' && (
        <video
          ref={videoRef}
          src={preview}
          muted
          loop
          playsInline
          autoPlay
          onCanPlay={() => setVideoReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle top-left badge & top-right duration (fade in on hover so 落版 artwork stays 100% clean at rest) */}
      {(badge || duration) && (
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {badge ? (
            <span className="apple-glass rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#1d1d1f] shadow-sm">
              {badge}
            </span>
          ) : (
            <span />
          )}
          {duration && (
            <span className="apple-dark-glass rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums text-white">
              {duration}
            </span>
          )}
        </div>
      )}

      {/* Center play / zoom icon on hover */}
      {showPlayHint && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/10">
          <div className="apple-glass flex h-12 w-12 scale-90 items-center justify-center rounded-full text-[#1d1d1f] opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
            {mediaType === 'image' ? (
              <Maximize2 className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
