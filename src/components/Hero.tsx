import React, { useState } from 'react';
import { Volume2, ArrowRight, Sparkles, CheckCircle2, Bookmark, Flame } from 'lucide-react';
import { speakMedicalTerm } from '../utils/speech';
import { MedicalTerm } from '../types';

interface HeroProps {
  onSelectTerm: (term: MedicalTerm) => void;
  quickTerms: MedicalTerm[];
  onExploreClick: () => void;
  onBrowseCategories: () => void;
  onStartQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectTerm,
  quickTerms,
  onExploreClick,
  onBrowseCategories,
  onStartQuiz
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handlePlay = (e: React.MouseEvent, term: MedicalTerm) => {
    e.stopPropagation();
    setPlayingId(term.id);
    speakMedicalTerm(term.term);
    setTimeout(() => setPlayingId(null), 1200);
  };

  return (
    <section id="home" className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-[#edf4ff]/60 border-b border-[#e4eaf2]/70">
      {/* Subtle background radial glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0ea5a8]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0b3d91]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-2 bg-[#eaf2ff] border border-[#cbdcf5] text-[#0b3d91] px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wide shadow-xs">
              <span className="text-base">🩺</span>
              <span>MEDICAL EDUCATION & NURSING REVISION</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-[#172033] tracking-tight leading-[1.08]">
              Master <span className="text-[#0b3d91] underline decoration-[#0ea5a8]/50 decoration-wavy decoration-2">Medical Terminology</span> Easily.
            </h1>

            <p className="text-[#64748b] text-base sm:text-lg max-w-xl leading-relaxed font-normal">
              Learn medical terminology, nursing concepts, root morphemes, exam preparation and revision material in a simple, structured, and interactive way.
            </p>

            {/* Quick feature pill tags */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-[#172033]/80 font-semibold">
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0ea5a8]" /> Root-Prefix-Suffix Decoders
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0ea5a8]" /> Native Audio Phonetics
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ff8a00]" /> AIIMS • RRB • KGMU • ESIC
              </span>
            </div>

            {/* Hero Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 bg-[#0b3d91] hover:bg-[#06265c] text-white font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Explore Terms</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onBrowseCategories}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#edf4ff] text-[#0b3d91] border border-[#d6e2f3] font-extrabold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                <span>Browse Categories</span>
              </button>

              <button
                onClick={onStartQuiz}
                className="inline-flex items-center justify-center gap-2 bg-[#ff8a00]/10 hover:bg-[#ff8a00]/20 text-[#c26500] border border-[#ff8a00]/30 font-extrabold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#ff8a00]" />
                <span>Test Flashcards</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Card (Quick Medical Revision) */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#e4eaf2] rounded-3xl p-6 sm:p-7 shadow-[0_12px_36px_rgba(11,61,145,0.08)] relative">
              <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-orange-100 text-orange-600">
                    <Flame className="w-5 h-5 fill-orange-500" />
                  </span>
                  <div>
                    <h2 className="font-black text-base sm:text-lg text-[#172033]">
                      Quick Medical Revision
                    </h2>
                    <p className="text-xs text-[#64748b]">Tap any term to listen & view clinical breakdown</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold bg-blue-50 text-[#0b3d91] px-2 py-1 rounded-md">
                  High Yield
                </span>
              </div>

              {/* Quick Revision Terms List */}
              <div className="space-y-2.5">
                {quickTerms.slice(0, 4).map((t) => (
                  <div
                    key={t.id}
                    onClick={() => onSelectTerm(t)}
                    className="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#e4eaf2] bg-[#fbfdff] hover:bg-[#edf4ff]/60 hover:border-[#cbdcf5] transition-all cursor-pointer text-left shadow-2xs hover:shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => handlePlay(e, t)}
                        title="Listen pronunciation"
                        className={`p-2 rounded-lg text-xs transition-colors ${
                          playingId === t.id
                            ? 'bg-[#0ea5a8] text-white'
                            : 'bg-slate-100 text-[#0b3d91] group-hover:bg-[#0b3d91] group-hover:text-white'
                        }`}
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>

                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-black text-[#0b3d91] group-hover:text-[#06265c]">
                            {t.term}
                          </strong>
                          <span className="text-[10px] font-bold text-[#0ea5a8] bg-cyan-50 px-1.5 py-0.2 rounded">
                            {t.category}
                          </span>
                        </div>
                        <span className="text-xs text-[#64748b] block font-medium">
                          {t.shortMeaning}
                        </span>
                      </div>
                    </div>

                    <div className="text-[#ff8a00] font-black text-sm group-hover:translate-x-1 transition-transform">
                      →
                    </div>
                  </div>
                ))}
              </div>

              {/* Card Footer tip */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#64748b]">
                <span className="italic">Pro-Tip: Click cards for etymology breakdown</span>
                <span className="font-bold text-[#0b3d91] hover:underline cursor-pointer" onClick={onExploreClick}>
                  View All 200+ Terms →
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
