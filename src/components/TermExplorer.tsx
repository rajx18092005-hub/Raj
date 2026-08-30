import React, { useState } from 'react';
import { Volume2, Bookmark, BookmarkCheck, ExternalLink, Sparkles, Filter, Check } from 'lucide-react';
import { MedicalTerm, SystemCategory } from '../types';
import { speakMedicalTerm } from '../utils/speech';

interface TermExplorerProps {
  terms: MedicalTerm[];
  selectedCategory: SystemCategory;
  onSelectCategory: (cat: SystemCategory) => void;
  onSelectTerm: (term: MedicalTerm) => void;
  savedTermIds: string[];
  onToggleBookmark: (termId: string) => void;
  searchTerm: string;
}

export const TermExplorer: React.FC<TermExplorerProps> = ({
  terms,
  selectedCategory,
  onSelectCategory,
  onSelectTerm,
  savedTermIds,
  onToggleBookmark,
  searchTerm
}) => {
  const [selectedExam, setSelectedExam] = useState<string>('All');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handlePronounce = (e: React.MouseEvent, term: MedicalTerm) => {
    e.stopPropagation();
    setPlayingId(term.id);
    speakMedicalTerm(term.term);
    setTimeout(() => setPlayingId(null), 1200);
  };

  const handleCopyTerm = (e: React.MouseEvent, term: MedicalTerm) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${term.term}: ${term.shortMeaning}`);
    setCopiedId(term.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const examOptions = ['All', 'AIIMS', 'NORCET', 'RRB', 'KGMU', 'ESIC', 'NCLEX'];

  const filteredTerms = terms.filter((term) => {
    if (selectedCategory !== 'All' && term.category !== selectedCategory) {
      return false;
    }
    if (selectedExam !== 'All' && !term.examsFeatured.includes(selectedExam as any)) {
      return false;
    }
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchTerm = term.term.toLowerCase().includes(q);
      const matchDef = term.definition.toLowerCase().includes(q);
      const matchShort = term.shortMeaning.toLowerCase().includes(q);
      const matchCat = term.category.toLowerCase().includes(q);
      const matchMorphemes = term.breakdown.some(
        (m) => m.part.toLowerCase().includes(q) || m.meaning.toLowerCase().includes(q)
      );
      if (!matchTerm && !matchDef && !matchShort && !matchCat && !matchMorphemes) {
        return false;
      }
    }
    return true;
  });

  return (
    <section className="py-16 md:py-20 bg-[#f7faff] border-y border-[#e4eaf2]" id="terms">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0ea5a8] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#ff8a00]" />
              <span>Comprehensive Terminology Library</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#172033] tracking-tight">
              Popular Medical Terms
            </h2>
            <p className="text-[#64748b] text-sm sm:text-base mt-1">
              Quick revision of high-yield medical terminology with etymological roots and clinical alerts.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Exam Focus:</span>
            <div className="flex flex-wrap gap-1">
              {examOptions.map((exam) => (
                <button
                  key={exam}
                  onClick={() => setSelectedExam(exam)}
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                    selectedExam === exam
                      ? 'bg-[#0b3d91] text-white border-[#0b3d91]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {exam}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* System Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {(['All', 'Cardiovascular', 'Respiratory', 'Gastrointestinal', 'Neurological', 'Urinary', 'Musculoskeletal', 'Reproductive', 'Hematology', 'Endocrine', 'Surgical & Diagnostic'] as SystemCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0ea5a8] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#64748b] mb-6">
          <span>
            Showing <strong className="text-[#172033]">{filteredTerms.length}</strong> term{filteredTerms.length === 1 ? '' : 's'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            {selectedExam !== 'All' ? ` for ${selectedExam}` : ''}
          </span>

          {(selectedCategory !== 'All' || selectedExam !== 'All' || searchTerm) && (
            <button
              onClick={() => {
                onSelectCategory('All');
                setSelectedExam('All');
              }}
              className="text-[#0b3d91] font-bold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Term Grid */}
        {filteredTerms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTerms.map((term) => {
              const isSaved = savedTermIds.includes(term.id);

              return (
                <article
                  key={term.id}
                  onClick={() => onSelectTerm(term)}
                  className="group bg-white border border-[#e4eaf2] rounded-2xl p-5 sm:p-6 shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(11,61,145,0.09)] hover:border-[#cbdcf5] transition-all duration-200 cursor-pointer flex flex-col justify-between text-left relative"
                >
                  <div>
                    {/* Top Row: Tag, Audio, Bookmark */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block bg-[#e9f9f9] text-[#087a7c] text-[11px] px-2.5 py-0.5 rounded-full font-extrabold tracking-wide uppercase">
                        {term.category}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => handlePronounce(e, term)}
                          title={`Listen to pronunciation (${term.pronunciation})`}
                          className={`p-1.5 rounded-lg text-xs transition-colors ${
                            playingId === term.id
                              ? 'bg-[#0ea5a8] text-white'
                              : 'bg-slate-100 text-[#0b3d91] hover:bg-[#0b3d91] hover:text-white'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(term.id);
                          }}
                          title={isSaved ? 'Remove from saved' : 'Save to study bookmarks'}
                          className={`p-1.5 rounded-lg text-xs transition-colors ${
                            isSaved
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-slate-100 text-slate-500 hover:text-amber-600 hover:bg-amber-50'
                          }`}
                        >
                          {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Term Title */}
                    <div className="mb-2">
                      <h3 className="text-xl font-black text-[#0b3d91] group-hover:text-[#06265c] tracking-tight">
                        {term.term}
                      </h3>
                      <span className="text-[11px] text-[#64748b] font-mono italic">
                        /{term.pronunciation}/
                      </span>
                    </div>

                    {/* Short Meaning */}
                    <p className="text-sm font-semibold text-[#172033] mb-3 leading-snug">
                      {term.shortMeaning}
                    </p>

                    {/* Root Breakdown Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {term.breakdown.map((m, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-bold bg-[#f1f5f9] text-[#334155] px-2 py-0.5 rounded-md border border-slate-200/60"
                        >
                          <span className="text-[#0b3d91]">{m.part}</span>{' '}
                          <span className="text-[#64748b]">({m.meaning})</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      {term.examsFeatured.slice(0, 3).map((exam) => (
                        <span key={exam} className="text-[10px] font-extrabold bg-blue-50 text-[#0b3d91] px-1.5 py-0.5 rounded">
                          {exam}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 font-bold text-[#0b3d91] group-hover:text-[#0ea5a8] transition-colors">
                      <span>Full Details</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-12 text-center max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <Filter className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#172033] mb-1">No matching terms found</h3>
            <p className="text-xs text-[#64748b] mb-4">
              Try searching with another root word, prefix, or reset your active filters.
            </p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setSelectedExam('All');
              }}
              className="bg-[#0b3d91] text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
