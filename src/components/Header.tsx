import React, { useState } from 'react';
import { Menu, X, Search, Bookmark, Sparkles, BookOpen } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  savedCount: number;
  onOpenBookmarks: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  onSearchClick,
  savedCount,
  onOpenBookmarks,
  activeSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Categories', href: '#categories' },
    { label: 'Terminology', href: '#terms' },
    { label: 'Root Decoder', href: '#decoder' },
    { label: 'Flashcards & Quiz', href: '#quiz' },
    { label: 'Exams', href: '#exams' },
    { label: 'Ebooks', href: '#ebooks' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#e4eaf2] shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="min-h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0b3d91] to-[#06265c] text-white flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
              MT
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-[#0b3d91] tracking-tight flex items-center gap-1">
                MEDICOSTERM
                <span className="w-2 h-2 rounded-full bg-[#0ea5a8] inline-block animate-pulse"></span>
              </div>
              <span className="block text-[#64748b] text-[10px] font-bold uppercase tracking-wider">
                Medical Education Platform
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#edf4ff] text-[#0b3d91]'
                      : 'text-[#172033]/80 hover:text-[#0b3d91] hover:bg-[#edf4ff]/70'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onSearchClick}
              title="Search Terms"
              className="p-2.5 rounded-xl text-[#0b3d91] hover:bg-[#edf4ff] transition-colors border border-slate-200/80 cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenBookmarks}
              title="View Bookmarks"
              className="relative p-2.5 rounded-xl text-[#0b3d91] hover:bg-[#edf4ff] transition-colors border border-slate-200/80 cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff8a00] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#0b3d91] text-white hover:bg-[#06265c] transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#e4eaf2] bg-white space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="block px-4 py-2.5 text-sm font-bold text-[#172033] hover:text-[#0b3d91] hover:bg-[#edf4ff] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 px-4 flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookmarks();
                }}
                className="flex-1 py-2.5 bg-[#edf4ff] text-[#0b3d91] font-bold text-xs rounded-xl flex items-center justify-center gap-2"
              >
                <Bookmark className="w-4 h-4" /> Saved Terms ({savedCount})
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
