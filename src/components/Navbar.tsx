import React from 'react';
import { Play } from 'lucide-react';
import { HERO_WORK, VideoWork } from '../data/works';

interface NavbarProps {
  onSelectWork: (work: VideoWork) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectWork }) => {
  return (
    <header className="apple-glass fixed inset-x-0 top-0 z-40 border-b border-black/[0.06]">
      <div className="mx-auto flex h-13 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          className="text-[17px] font-semibold tracking-[-0.02em] text-[#1d1d1f] transition-opacity hover:opacity-70"
        >
          Moo<span className="text-[#86868b]">.</span>
        </a>

        <nav className="hidden items-center gap-7 text-[13px] font-normal text-[#1d1d1f]/75 md:flex">
          <a href="#foshan" className="transition-colors hover:text-[#1d1d1f]">
            佛山发酵节
          </a>
          <a href="#nanjing" className="transition-colors hover:text-[#1d1d1f]">
            南京发酵节
          </a>
          <a href="#shanghai" className="transition-colors hover:text-[#1d1d1f]">
            上海发酵节
          </a>
          <a href="#sls" className="transition-colors hover:text-[#1d1d1f]">
            上粮山首店
          </a>
          <a href="#rio" className="transition-colors hover:text-[#1d1d1f]">
            RIO 小暖酒
          </a>
          <a href="#djxg" className="transition-colors hover:text-[#1d1d1f]">
            大惊小怪
          </a>
        </nav>

        <button
          type="button"
          onClick={() => onSelectWork(HERO_WORK)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1d1d1f] px-3.5 py-1.5 text-[12px] font-medium text-white transition-all hover:bg-[#333336] active:scale-[0.98]"
        >
          <Play className="h-3 w-3 fill-current" />
          播放佛山主片
        </button>
      </div>
    </header>
  );
};
