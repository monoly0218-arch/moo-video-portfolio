import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="dark-glass fixed inset-x-0 top-0 z-40 border-b border-white/[0.06]">
      <div className="mx-auto flex h-13 max-w-[1360px] items-center justify-between px-5 sm:px-10">
        <a
          href="#hero"
          className="font-mono-tech inline-flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-75"
        >
          <span className="h-2 w-2 rounded-full bg-[#d4ff33]" />
          MOO
        </a>

        <nav className="flex items-center gap-7 text-[11px] font-mono-tech tracking-[0.14em] uppercase text-white/60 sm:gap-10">
          <a href="#selected" className="transition-colors hover:text-[#d4ff33]">
            Selected Work
          </a>
          <a href="#series" className="transition-colors hover:text-[#d4ff33]">
            Series
          </a>
        </nav>

        <span className="font-mono-tech hidden text-[11px] tracking-[0.14em] text-white/35 sm:inline">
          35MM · ARCHIVE 2026
        </span>
      </div>
    </header>
  );
};
