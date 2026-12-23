import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="apple-glass fixed inset-x-0 top-0 z-40 border-b border-black/[0.06]">
      <nav className="mx-auto flex h-11 max-w-[1024px] items-center justify-center gap-7 px-5 text-[12px] font-normal tracking-[-0.01em] text-[#1d1d1f]/80 sm:gap-9">
        <a href="#hero" className="text-[#1d1d1f] transition-opacity hover:opacity-60">
          Moo
        </a>
        <a href="#foshan" className="transition-colors hover:text-[#1d1d1f]">
          佛山
        </a>
        <a href="#nanjing" className="transition-colors hover:text-[#1d1d1f]">
          南京
        </a>
        <a href="#shanghai" className="transition-colors hover:text-[#1d1d1f]">
          上海
        </a>
        <a href="#sls" className="transition-colors hover:text-[#1d1d1f]">
          上粮山
        </a>
        <a href="#rio" className="transition-colors hover:text-[#1d1d1f]">
          RIO
        </a>
        <a href="#djxg" className="transition-colors hover:text-[#1d1d1f]">
          大惊小怪
        </a>
      </nav>
    </header>
  );
};
