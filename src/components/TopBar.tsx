import React from 'react';
import { Sparkles, Bookmark, BookOpen } from 'lucide-react';

interface TopBarProps {
  savedCount: number;
  onOpenBookmarks: () => void;
  onOpenQuiz: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ savedCount, onOpenBookmarks, onOpenQuiz }) => {
  return (
    <div className="bg-[#06265c] text-white text-xs md:text-sm py-2 px-4 border-b border-blue-950/40">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2 font-medium tracking-wide">
          <span className="inline-flex items-center gap-1.5 bg-[#0ea5a8]/20 text-[#38e1e4] px-2 py-0.5 rounded-full text-[11px] font-bold border border-[#0ea5a8]/40">
            <Sparkles className="w-3 h-3 text-[#ff8a00]" />
            AIIMS • NORCET • RRB • KGMU • ESIC
          </span>
          <span className="hidden md:inline text-blue-200/80">|</span>
          <span className="text-blue-100 font-medium">Medical Terminology • Nursing Notes • Exam Prep</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <button 
            onClick={onOpenQuiz}
            className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#ff8a00]" />
            <span>Practice Quiz</span>
          </button>

          <button 
            onClick={onOpenBookmarks}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md text-white transition-colors cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#38e1e4]" />
            <span>Saved ({savedCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
