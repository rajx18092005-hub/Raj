import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/medicalData';
import { SystemCategory } from '../types';

interface CategoryGridProps {
  selectedCategory: SystemCategory;
  onSelectCategory: (cat: SystemCategory) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <section className="py-16 md:py-20" id="categories">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0ea5a8] uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>System-Wise Classification</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#172033] tracking-tight">
              Explore Categories
            </h2>
            <p className="text-[#64748b] text-sm sm:text-base mt-1">
              Study medical terminology topic-wise with high-yield clinical systems.
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('All')}
            className={`font-extrabold text-sm px-4 py-2 rounded-xl transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#0b3d91] text-white shadow-xs'
                : 'text-[#0b3d91] hover:bg-[#edf4ff]'
            }`}
          >
            Show All Categories ({CATEGORIES_DATA.reduce((a, c) => a + c.termCount, 0)}+ terms)
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CATEGORIES_DATA.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <div
                key={category.id}
                onClick={() => {
                  onSelectCategory(category.id);
                  const termsEl = document.getElementById('terms');
                  if (termsEl) termsEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group relative bg-white border rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer text-left ${
                  isSelected
                    ? 'border-[#0b3d91] ring-2 ring-[#0b3d91]/20 shadow-[0_10px_25px_rgba(11,61,145,0.12)] bg-[#fbfdff]'
                    : 'border-[#e4eaf2] hover:-translate-y-1 hover:border-[#cbdcf5] hover:shadow-[0_10px_30px_rgba(11,61,145,0.08)]'
                }`}
              >
                {/* Top Badge icon & count */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#edf4ff] group-hover:bg-[#0b3d91]/10 flex items-center justify-center text-2xl transition-colors">
                    {category.icon}
                  </div>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-[#0b3d91] group-hover:text-white transition-colors">
                    {category.termCount} terms
                  </span>
                </div>

                <h3 className="font-extrabold text-base sm:text-lg text-[#172033] group-hover:text-[#0b3d91] transition-colors mb-1">
                  {category.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#64748b] line-clamp-2 leading-relaxed mb-3">
                  {category.description}
                </p>

                <div className="flex items-center gap-1 text-xs font-bold text-[#0ea5a8] group-hover:text-[#0b3d91] transition-colors">
                  <span>Browse terms</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
