import React, { useState } from 'react';
import { Sparkles, Puzzle, Volume2, ArrowRight, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { ROOT_ELEMENTS } from '../data/medicalData';
import { RootPrefixSuffixItem } from '../types';
import { speakMedicalTerm } from '../utils/speech';

export const RootDecoder: React.FC = () => {
  const prefixes = ROOT_ELEMENTS.filter((e) => e.type === 'prefix');
  const roots = ROOT_ELEMENTS.filter((e) => e.type === 'root');
  const suffixes = ROOT_ELEMENTS.filter((e) => e.type === 'suffix');

  const [selectedPrefix, setSelectedPrefix] = useState<RootPrefixSuffixItem | null>(prefixes[0]);
  const [selectedRoot, setSelectedRoot] = useState<RootPrefixSuffixItem | null>(roots[0]);
  const [selectedSuffix, setSelectedSuffix] = useState<RootPrefixSuffixItem | null>(suffixes[0]);

  const [activeGlossaryTab, setActiveGlossaryTab] = useState<'all' | 'prefix' | 'root' | 'suffix'>('all');
  const [glossarySearch, setGlossarySearch] = useState('');

  // Synthesize combined term
  const cleanPrefix = selectedPrefix ? selectedPrefix.element.replace('-', '') : '';
  const cleanRoot = selectedRoot ? selectedRoot.element.split('/')[0] : '';
  const cleanSuffix = selectedSuffix ? selectedSuffix.element.replace('-', '') : '';

  const constructedWord = selectedPrefix && selectedRoot && selectedSuffix
    ? `${cleanPrefix.toLowerCase()}${cleanRoot.toLowerCase()}${cleanSuffix.toLowerCase()}`
    : selectedRoot && selectedSuffix
    ? `${cleanRoot.toLowerCase()}${cleanSuffix.toLowerCase()}`
    : 'Select elements';

  // Capitalize first letter
  const formattedWord = constructedWord.charAt(0).toUpperCase() + constructedWord.slice(1);

  const combinedMeaning = `A condition related to ${selectedPrefix ? selectedPrefix.meaning.toLowerCase() + ' ' : ''}${selectedRoot ? selectedRoot.meaning.toLowerCase() + ' ' : ''}characterized by ${selectedSuffix ? selectedSuffix.meaning.toLowerCase() : ''}.`;

  const handlePronounce = () => {
    speakMedicalTerm(formattedWord);
  };

  const filteredGlossary = ROOT_ELEMENTS.filter((item) => {
    if (activeGlossaryTab !== 'all' && item.type !== activeGlossaryTab) return false;
    if (glossarySearch) {
      const q = glossarySearch.toLowerCase();
      return (
        item.element.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.examples.some((ex) => ex.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <section className="py-16 md:py-20 bg-white border-b border-[#e4eaf2]" id="decoder">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-cyan-50 border border-cyan-200 text-[#0ea5a8] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            <Puzzle className="w-3.5 h-3.5" />
            <span>Interactive Word Construction Lab</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#172033] tracking-tight">
            Medical Root & Morpheme Decoder
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base mt-2">
            Decode any complex medical word by assembling its Greek & Latin building blocks: Prefix + Root + Suffix.
          </p>
        </div>

        {/* Decoder Workbench Card */}
        <div className="bg-gradient-to-br from-[#f8faff] via-white to-[#edf4ff] border border-[#d6e2f3] rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(11,61,145,0.06)] mb-12">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            
            {/* Step 1: Prefix Picker */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[10px] font-black uppercase text-[#0b3d91] tracking-wider block mb-2">
                1. Select Prefix (Condition / Speed / Size)
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {prefixes.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPrefix(p)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedPrefix?.id === p.id
                        ? 'bg-[#0b3d91] text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{p.element}</span>
                    <span className={`text-[10px] ${selectedPrefix?.id === p.id ? 'text-blue-200' : 'text-slate-400'}`}>
                      {p.meaning}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Root Picker */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[10px] font-black uppercase text-[#0ea5a8] tracking-wider block mb-2">
                2. Select Root (Body Organ / Tissue)
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {roots.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedRoot(r)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedRoot?.id === r.id
                        ? 'bg-[#0ea5a8] text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{r.element}</span>
                    <span className={`text-[10px] ${selectedRoot?.id === r.id ? 'text-teal-100' : 'text-slate-400'}`}>
                      {r.meaning}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Suffix Picker */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[10px] font-black uppercase text-[#ff8a00] tracking-wider block mb-2">
                3. Select Suffix (Procedure / Pathology)
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {suffixes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSuffix(s)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      selectedSuffix?.id === s.id
                        ? 'bg-[#ff8a00] text-white shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{s.element}</span>
                    <span className={`text-[10px] ${selectedSuffix?.id === s.id ? 'text-orange-100' : 'text-slate-400'}`}>
                      {s.meaning}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Constructed Result Banner */}
          <div className="bg-white border-2 border-[#0b3d91]/20 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-xs font-bold text-slate-400">Decoded Medical Term:</span>
                <span className="text-xs font-extrabold text-[#0ea5a8] bg-cyan-50 px-2 py-0.5 rounded">
                  Compound
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-[#0b3d91] tracking-tight flex items-center justify-center md:justify-start gap-2">
                <span>{formattedWord}</span>
                <button
                  onClick={handlePronounce}
                  title="Pronounce decoded term"
                  className="p-1.5 rounded-lg bg-[#edf4ff] text-[#0b3d91] hover:bg-[#0b3d91] hover:text-white transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm font-semibold text-slate-700">
                {combinedMeaning}
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-1.5 shrink-0">
              <span className="text-[11px] font-bold text-slate-500">Morpheme Formula:</span>
              <div className="flex items-center gap-1 font-mono text-xs font-bold">
                <span className="text-[#0b3d91] bg-blue-50 px-2 py-1 rounded">{selectedPrefix?.element}</span>
                <span>+</span>
                <span className="text-[#0ea5a8] bg-cyan-50 px-2 py-1 rounded">{selectedRoot?.element}</span>
                <span>+</span>
                <span className="text-[#ff8a00] bg-orange-50 px-2 py-1 rounded">{selectedSuffix?.element}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Searchable Morpheme Glossary Table */}
        <div className="bg-white border border-[#e4eaf2] rounded-3xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
            <div>
              <h3 className="font-extrabold text-lg text-[#172033]">
                Medical Morpheme Glossary
              </h3>
              <p className="text-xs text-[#64748b]">Search through essential prefixes, roots, and suffixes</p>
            </div>

            {/* Filter Tabs & Search */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Filter roots/suffixes..."
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-1 focus:ring-[#0b3d91]"
              />

              <div className="flex gap-1">
                {(['all', 'prefix', 'root', 'suffix'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveGlossaryTab(tab)}
                    className={`text-xs font-bold px-2.5 py-1.5 rounded-lg uppercase tracking-wider cursor-pointer transition-colors ${
                      activeGlossaryTab === tab
                        ? 'bg-[#0b3d91] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Glossary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
            {filteredGlossary.map((item) => (
              <div key={item.id} className="p-3 rounded-xl border border-slate-100 bg-[#fbfdff] hover:bg-[#edf4ff]/40 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-sm text-[#0b3d91]">{item.element}</span>
                  <span className={`text-[10px] font-black uppercase px-2 py-0.2 rounded-full ${
                    item.type === 'prefix' ? 'bg-blue-100 text-blue-700' :
                    item.type === 'root' ? 'bg-teal-100 text-teal-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {item.type}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-700 mb-1.5">
                  = {item.meaning}
                </div>
                <div className="text-[11px] text-slate-500 flex flex-wrap gap-1">
                  <span className="font-bold">Examples:</span>
                  {item.examples.map((ex, i) => (
                    <span key={i} className="underline decoration-slate-300">
                      {ex}{i < item.examples.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
