import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="dark-glass fixed inset-x-0 top-0 z-40 border-b border-white/[0.06]">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-5 sm:px-10">
        <a
          href="#hero"
          className="font-display inline-flex items-center rounded-full bg-[#d4ff33] px-3 py-1 text-[12px] font-semibold tracking-[0.12em] text-[#070809] transition-transform hover:scale-105"
        >
          MOO
        </a>

        <nav className="hidden items-center gap-9 text-[12px] font-normal tracking-[0.1em] uppercase text-white/65 md:flex">
          <a href="#selected" className="transition-colors hover:text-white">
            Selected Work
          </a>
          <a href="#series" className="transition-colors hover:text-white">
            Series
          </a>
          <a href="#djxg" className="transition-colors hover:text-white">
            Fantasy
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] font-normal tracking-[0.08em] uppercase text-white/85 transition-colors hover:border-[#d4ff33]/60 hover:text-[#d4ff33]"
        >
          Get in Touch
        </a>
      </div>
    </header>
  );
};
