import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface VideoCardMediaProps {
  poster: string;
  preview?: string;
  alt: string;
  aspectClass?: string;
  duration?: string;
  className?: string;
  parallaxMedia?: boolean;
}

export const VideoCardMedia: React.FC<VideoCardMediaProps> = ({
  poster,
  preview,
  alt,
  aspectClass = 'aspect-[3/4]',
  duration,
  className = '',
  parallaxMedia = true,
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
      className={`relative w-full overflow-hidden bg-[#101215] ${aspectClass} ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Inner wrapper animated by GSAP Scroll3DGrid counter-scale */}
      <div
        className={`h-full w-full ${parallaxMedia ? 'scroll3d-inner-media' : ''}`}
        style={{ willChange: 'transform' }}
      >
        <img
          src={poster}
          alt={alt}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </div>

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
        <div className="pointer-events-none absolute top-3.5 right-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="dark-glass font-mono-tech rounded-full border border-white/15 px-2.5 py-1 text-[10px] tracking-[0.12em] text-white">
            {duration}
          </span>
        </div>
      )}

      {/* Subtle hover play badge */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-400 group-hover:bg-black/22">
        <div className="flex h-13 w-13 scale-90 items-center justify-center rounded-full bg-[#d4ff33] text-[#070809] opacity-0 shadow-[0_12px_36px_rgba(212,255,51,0.3)] transition-all duration-400 ease-out group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </div>
      </div>
    </div>
  );
};
