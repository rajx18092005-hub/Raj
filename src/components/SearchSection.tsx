import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { SystemCategory } from '../types';

interface SearchSectionProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: SystemCategory;
  onSelectCategory: (category: SystemCategory) => void;
  totalMatches: number;
}

export const SearchSection: React.FC<SearchSectionProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  totalMatches
}) => {
  const quickSearches = ['Tachycardia', 'Dyspnea', 'Hematuria', 'Cholecystectomy', 'Hypoglycemia', 'Oliguria', 'Pancytopenia'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = document.getElementById('terms');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="-mt-7 relative z-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-3 sm:p-4 rounded-2xl shadow-[0_10px_30px_rgba(11,61,145,0.12)] border border-[#e4eaf2] flex flex-col sm:flex-row items-center gap-3 transition-all focus-within:ring-2 focus-within:ring-[#0ea5a8]/40 focus-within:border-[#0ea5a8]"
        >
          <div className="flex items-center gap-3 w-full px-3 py-1 flex-1">
            <Search className="w-5 h-5 text-[#0b3d91] shrink-0" />
            <input
              id="termSearch"
              type="search"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by medical term, root, prefix, suffix, or condition (e.g., Tachycardia, -itis, Dyspnea)..."
              className="w-full text-[#172033] placeholder:text-[#64748b]/70 text-sm sm:text-base outline-hidden bg-transparent font-medium"
              aria-label="Search medical terminology"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-[#0b3d91] hover:bg-[#06265c] text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer shrink-0"
          >
            Search Terms
          </button>
        </form>

        {/* Quick query tags */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-[#64748b]">
            <span className="font-bold text-[#172033] flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#0ea5a8]" /> Quick Trends:
            </span>
            {quickSearches.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  onSearchChange(tag);
                  const el = document.getElementById('terms');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white hover:bg-[#edf4ff] hover:text-[#0b3d91] text-slate-600 font-semibold px-2.5 py-1 rounded-md border border-slate-200 transition-colors cursor-pointer shadow-2xs"
              >
                {tag}
              </button>
            ))}
          </div>

          {searchTerm && (
            <span className="text-xs font-bold text-[#0ea5a8] bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-200">
              Found {totalMatches} term{totalMatches === 1 ? '' : 's'}
            </span>
          )}
        </div>
      </div>
    </section>
  );
};
