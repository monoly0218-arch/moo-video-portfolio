import React, { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (selector: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="dark-glass fixed inset-x-0 top-0 z-40 border-b border-white/[0.06]">
      {/* Live 2px cinema reel progress hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/[0.05]">
        <div
          className="h-full origin-left bg-[#d4ff33] transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="mx-auto flex h-13 max-w-[1360px] items-center justify-between px-5 sm:px-10">
        <a
          href="#hero"
          onClick={(e) => handleLink(e, '#hero')}
          className="font-mono-tech inline-flex items-center gap-2.5 text-[12px] tracking-[0.18em] uppercase text-white transition-opacity hover:opacity-75"
        >
          <span className="h-2 w-2 rounded-full bg-[#d4ff33] shadow-[0_0_10px_rgba(212,255,51,0.75)]" />
          MOO
        </a>

        <nav className="font-mono-tech flex items-center gap-7 text-[11px] tracking-[0.15em] uppercase text-white/60 sm:gap-10">
          <a
            href="#selected"
            onClick={(e) => handleLink(e, '#selected')}
            className="transition-colors hover:text-[#d4ff33]"
          >
            Selected Work
          </a>
          <a
            href="#series"
            onClick={(e) => handleLink(e, '#series')}
            className="transition-colors hover:text-[#d4ff33]"
          >
            Series
          </a>
        </nav>

        <span className="font-mono-tech hidden text-[11px] tracking-[0.16em] text-white/38 tabular-nums sm:inline">
          35MM · {String(Math.round(progress * 100)).padStart(3, '0')}%
        </span>
      </div>
    </header>
  );
};
