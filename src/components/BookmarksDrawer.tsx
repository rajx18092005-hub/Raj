import React from 'react';
import { X, Bookmark, Trash2, Volume2, ArrowRight, Share2, Printer } from 'lucide-react';
import { MedicalTerm } from '../types';
import { speakMedicalTerm } from '../utils/speech';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedTerms: MedicalTerm[];
  onRemoveBookmark: (termId: string) => void;
  onClearAll: () => void;
  onSelectTerm: (term: MedicalTerm) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  savedTerms,
  onRemoveBookmark,
  onClearAll,
  onSelectTerm
}) => {
  if (!isOpen) return null;

  const handleCopyAll = () => {
    const text = savedTerms.map((t) => `${t.term} (${t.category}): ${t.shortMeaning}`).join('\n');
    navigator.clipboard.writeText(text);
    alert('Copied all saved terms to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between text-left animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#0b3d91]" />
            <h3 className="font-black text-lg text-[#172033]">
              Saved Terms ({savedTerms.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Saved Terms */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {savedTerms.length > 0 ? (
            savedTerms.map((term) => (
              <div
                key={term.id}
                className="p-4 rounded-2xl border border-slate-200 bg-[#fbfdff] hover:bg-[#edf4ff]/50 transition-colors flex flex-col justify-between group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#087a7c] bg-teal-50 px-2 py-0.5 rounded">
                      {term.category}
                    </span>
                    <h4 
                      onClick={() => {
                        onSelectTerm(term);
                        onClose();
                      }}
                      className="font-black text-base text-[#0b3d91] hover:underline cursor-pointer mt-1"
                    >
                      {term.term}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => speakMedicalTerm(term.term)}
                      title="Pronounce"
                      className="p-1.5 text-slate-400 hover:text-[#0b3d91] hover:bg-slate-100 rounded-md"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onRemoveBookmark(term.id)}
                      title="Remove"
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 font-medium line-clamp-2">
                  {term.shortMeaning}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-16 px-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
                <Bookmark className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-800 mb-1">No saved terms yet</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Click the bookmark icon on any medical term card or modal to save it for quick revision.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        {savedTerms.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-2">
            <div className="flex gap-2">
              <button
                onClick={handleCopyAll}
                className="flex-1 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 font-bold text-xs text-slate-700 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Share2 className="w-3.5 h-3.5" /> Copy List
              </button>

              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 font-bold text-xs text-slate-700 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" /> Print Notes
              </button>
            </div>

            <button
              onClick={onClearAll}
              className="w-full text-center text-xs font-bold text-rose-600 hover:underline py-1 cursor-pointer"
            >
              Clear All Saved Terms
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
