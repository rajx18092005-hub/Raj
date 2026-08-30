import React, { useState } from 'react';
import { X, Volume2, Bookmark, BookmarkCheck, AlertTriangle, Activity, Sparkles, Check, Share2 } from 'lucide-react';
import { MedicalTerm } from '../types';
import { speakMedicalTerm } from '../utils/speech';

interface TermDetailModalProps {
  term: MedicalTerm | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleBookmark: (id: string) => void;
  onSelectRelatedTerm?: (termName: string) => void;
}

export const TermDetailModal: React.FC<TermDetailModalProps> = ({
  term,
  onClose,
  isSaved,
  onToggleBookmark,
  onSelectRelatedTerm
}) => {
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!term) return null;

  const handlePronounce = () => {
    setIsPlaying(true);
    speakMedicalTerm(term.term);
    setTimeout(() => setIsPlaying(false), 1200);
  };

  const handleCopy = () => {
    const text = `${term.term} (${term.pronunciation})\nCategory: ${term.category}\nMeaning: ${term.definition}\nClinical Note: ${term.clinicalSignificance || ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Modal Container */}
      <div 
        className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="bg-[#e9f9f9] text-[#087a7c] text-xs px-2.5 py-1 rounded-full font-black uppercase">
              {term.category}
            </span>
            <span className="text-xs font-bold text-slate-400">•</span>
            <span className="text-xs font-bold text-slate-600">
              {term.difficulty} Level
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
              title="Copy Term Summary"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onToggleBookmark(term.id)}
              className={`p-2 rounded-xl transition-colors ${
                isSaved
                  ? 'bg-amber-100 text-amber-700'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
              title={isSaved ? 'Remove from Saved' : 'Save Term'}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Term Title & Pronunciation */}
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black text-[#0b3d91] tracking-tight">
                {term.term}
              </h2>
              <button
                onClick={handlePronounce}
                className={`p-2.5 rounded-xl border transition-all ${
                  isPlaying
                    ? 'bg-[#0ea5a8] text-white border-[#0ea5a8]'
                    : 'bg-[#edf4ff] text-[#0b3d91] border-[#cbdcf5] hover:bg-[#0b3d91] hover:text-white'
                }`}
                title="Play Audio Pronunciation"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm font-mono text-[#64748b] mt-1 font-semibold">
              Phonetic: /{term.pronunciation}/
            </p>
          </div>

          {/* Etymology / Morpheme Breakdown Card */}
          <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-4 sm:p-5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#ff8a00]" />
              Etymology & Word Parts (Morphemes)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {term.breakdown.map((part, idx) => (
                <div key={idx} className="bg-white border border-slate-200/80 rounded-xl p-3 shadow-2xs">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#0ea5a8] uppercase mb-1">
                    <span>{part.type}</span>
                    {part.origin && <span className="text-slate-400">{part.origin}</span>}
                  </div>
                  <div className="font-extrabold text-sm text-[#0b3d91]">
                    {part.part}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5 font-medium">
                    = {part.meaning}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Definition */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Clinical Definition
            </h4>
            <p className="text-base text-[#172033] leading-relaxed font-medium">
              {term.definition}
            </p>
          </div>

          {/* Clinical Significance */}
          {term.clinicalSignificance && (
            <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0b3d91] mb-1.5 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#0b3d91]" />
                Pathophysiology & Clinical Context
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {term.clinicalSignificance}
              </p>
            </div>
          )}

          {/* Nursing Alert / Red Flag */}
          {term.nursingAlert && (
            <div className="bg-amber-50/80 border border-amber-200/90 rounded-2xl p-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-amber-900 mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Nursing Alert & Exam Spotter
              </h4>
              <p className="text-sm text-amber-950 leading-relaxed font-medium">
                {term.nursingAlert}
              </p>
            </div>
          )}

          {/* Normal Values / Signs */}
          {term.normalValuesOrSigns && (
            <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-600 gap-2">
              <span className="font-bold text-slate-800">Diagnostic Values / Reference:</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded-lg font-mono font-medium text-slate-800">
                {term.normalValuesOrSigns}
              </span>
            </div>
          )}

          {/* Exam Badges */}
          <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-slate-500">High-Yield in Exams:</span>
            {term.examsFeatured.map((exam) => (
              <span key={exam} className="text-xs font-black bg-[#0b3d91] text-white px-2.5 py-1 rounded-lg">
                {exam}
              </span>
            ))}
          </div>

          {/* Mnemonic Memory Trick */}
          {term.mnemonic && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-950 font-medium">
              <span className="font-bold text-emerald-800 mr-1">💡 Memory Mnemonic:</span>
              {term.mnemonic}
            </div>
          )}

          {/* Related Terms */}
          {term.relatedTerms && term.relatedTerms.length > 0 && (
            <div className="border-t border-slate-100 pt-4">
              <span className="text-xs font-extrabold text-slate-500 block mb-2">Related Medical Terms:</span>
              <div className="flex flex-wrap gap-2">
                {term.relatedTerms.map((rel) => (
                  <button
                    key={rel}
                    onClick={() => {
                      if (onSelectRelatedTerm) onSelectRelatedTerm(rel);
                    }}
                    className="text-xs font-bold bg-slate-100 hover:bg-[#edf4ff] hover:text-[#0b3d91] text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                  >
                    {rel} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span>MedicosTerm Clinical Knowledge Base</span>
          <button
            onClick={onClose}
            className="bg-[#0b3d91] hover:bg-[#06265c] text-white font-bold px-5 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
