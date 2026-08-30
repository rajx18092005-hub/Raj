import React, { useState } from 'react';
import { BookOpen, Download, Eye, FileText, CheckCircle2, X, Sparkles, Printer } from 'lucide-react';
import { EBOOKS_DATA } from '../data/medicalData';
import { EbookItem } from '../types';

export const EbooksSection: React.FC = () => {
  const [selectedEbook, setSelectedEbook] = useState<EbookItem | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleDownload = (ebook: EbookItem) => {
    // Simulate instant download helper
    const element = document.createElement('a');
    const file = new Blob([`${ebook.title}\n\n${ebook.description}\n\n${ebook.previewSample}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${ebook.id}-medicos-term-notes.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setDownloadSuccess(ebook.id);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <section className="py-16 md:py-20" id="ebooks">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Main Feature Banner from User's template */}
        <div className="bg-gradient-to-r from-[#082e6d] via-[#0b3d91] to-[#0ea5a8] text-white rounded-3xl p-8 sm:p-12 shadow-[0_16px_40px_rgba(11,61,145,0.18)] mb-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

          <div className="space-y-3 max-w-xl text-left">
            <div className="inline-flex items-center gap-1.5 bg-white/15 px-3 py-1 rounded-full text-xs font-bold text-teal-200 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-[#ff8a00]" />
              <span>Free High-Yield Student Downloads</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              📖 Medical Terminology Ebooks & Notes
            </h2>
            <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
              Download organized medical terminology resources designed for quick revision, nursing students, and competitive exam preparation (AIIMS, RRB, KGMU, ESIC).
            </p>
          </div>

          <button
            onClick={() => setSelectedEbook(EBOOKS_DATA[0])}
            className="bg-white hover:bg-slate-100 text-[#0b3d91] font-black text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer shrink-0 whitespace-nowrap"
          >
            Explore Ebooks →
          </button>
        </div>

        {/* Ebook Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EBOOKS_DATA.map((ebook) => (
            <div
              key={ebook.id}
              className="bg-white border border-[#e4eaf2] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between text-left"
            >
              <div>
                {/* Book header badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-extrabold bg-blue-50 text-[#0b3d91] px-2.5 py-1 rounded-md">
                    {ebook.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {ebook.pages} Pages • {ebook.fileSize}
                  </span>
                </div>

                {/* Cover graphic */}
                <div className={`w-full h-32 rounded-2xl bg-gradient-to-br ${ebook.coverGradient} p-4 text-white flex flex-col justify-between mb-4 shadow-xs`}>
                  <span className="text-2xl">{ebook.icon}</span>
                  <div>
                    <h4 className="font-extrabold text-sm line-clamp-1 leading-snug">{ebook.title}</h4>
                    <span className="text-[10px] text-blue-200 block">MedicosTerm Study Series</span>
                  </div>
                </div>

                <h3 className="font-extrabold text-base text-[#172033] mb-1 leading-snug">
                  {ebook.title}
                </h3>
                <p className="text-xs text-[#64748b] line-clamp-2 mb-4">
                  {ebook.description}
                </p>

                {/* Chapter bullet previews */}
                <div className="space-y-1 text-[11px] text-slate-600 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700 block mb-1">Key Chapters:</span>
                  {ebook.chapters.slice(0, 3).map((ch, i) => (
                    <div key={i} className="line-clamp-1 flex items-center gap-1.5">
                      <span className="text-[#0ea5a8]">•</span> {ch}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => setSelectedEbook(ebook)}
                  className="flex-1 py-2.5 bg-[#edf4ff] hover:bg-[#d6e2f3] text-[#0b3d91] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> Read Preview
                </button>

                <button
                  onClick={() => handleDownload(ebook)}
                  className="py-2.5 px-4 bg-[#0b3d91] hover:bg-[#06265c] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  title="Download Summary"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadSuccess === ebook.id ? 'Saved!' : 'Get PDF'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Ebook Preview Modal */}
        {selectedEbook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div 
              className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 text-left relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0b3d91]" />
                  <span className="font-extrabold text-sm text-[#0b3d91]">Ebook Document Reader</span>
                </div>
                <button
                  onClick={() => setSelectedEbook(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-black text-[#172033]">{selectedEbook.title}</h3>
                  <p className="text-xs text-slate-500 font-semibold">{selectedEbook.subtitle}</p>
                </div>

                <div className="bg-slate-900 text-slate-100 font-mono text-xs p-5 rounded-2xl whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto border border-slate-800 shadow-inner">
                  {selectedEbook.previewSample}
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Table of Contents</h4>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {selectedEbook.chapters.map((ch, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0ea5a8]" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => window.print()}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print Document
                </button>

                <button
                  onClick={() => {
                    handleDownload(selectedEbook);
                    setSelectedEbook(null);
                  }}
                  className="bg-[#0b3d91] hover:bg-[#06265c] text-white font-extrabold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" /> Download Revision File
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
