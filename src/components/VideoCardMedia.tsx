import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface VideoCardMediaProps {
  poster: string;
  preview?: string;
  alt: string;
  aspectClass?: string;
  duration?: string;
  className?: string;
}

export const VideoCardMedia: React.FC<VideoCardMediaProps> = ({
  poster,
  preview,
  alt,
  aspectClass = 'aspect-[3/4]',
  duration,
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
      className={`relative w-full overflow-hidden bg-[#111316] ${aspectClass} ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <img
        src={poster}
        alt={alt}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {hovered && preview && (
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

      {duration && (
        <div className="pointer-events-none absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="dark-glass font-mono-tech rounded-full border border-white/15 px-2.5 py-1 text-[10px] tracking-wider text-white">
            {duration}
          </span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20">
        <div className="flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-[#d4ff33] text-[#070809] opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </div>
      </div>
    </div>
  );
};
