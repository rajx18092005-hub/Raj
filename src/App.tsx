import React, { useState, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SearchSection } from './components/SearchSection';
import { CategoryGrid } from './components/CategoryGrid';
import { TermExplorer } from './components/TermExplorer';
import { RootDecoder } from './components/RootDecoder';
import { FlashcardsQuiz } from './components/FlashcardsQuiz';
import { ExamPreparation } from './components/ExamPreparation';
import { EbooksSection } from './components/EbooksSection';
import { TermDetailModal } from './components/TermDetailModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { Footer } from './components/Footer';

import { MEDICAL_TERMS_DATA } from './data/medicalData';
import { MedicalTerm, SystemCategory } from './types';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SystemCategory>('All');
  const [selectedTerm, setSelectedTerm] = useState<MedicalTerm | null>(null);
  const [savedTermIds, setSavedTermIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('medicosterm_saved');
      return saved ? JSON.parse(saved) : ['tachycardia', 'dyspnea', 'cholecystectomy'];
    } catch {
      return ['tachycardia', 'dyspnea', 'cholecystectomy'];
    }
  });
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [activeNavSection, setActiveNavSection] = useState('home');

  // Save bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('medicosterm_saved', JSON.stringify(savedTermIds));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  }, [savedTermIds]);

  // Handle active section scrolling highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'categories', 'terms', 'decoder', 'quiz', 'exams', 'ebooks', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNavSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleBookmark = (termId: string) => {
    setSavedTermIds((prev) =>
      prev.includes(termId) ? prev.filter((id) => id !== termId) : [...prev, termId]
    );
  };

  const handleClearAllBookmarks = () => {
    if (confirm('Are you sure you want to clear all saved terms?')) {
      setSavedTermIds([]);
    }
  };

  const savedTerms = MEDICAL_TERMS_DATA.filter((t) => savedTermIds.includes(t.id));

  // Quick revision terms for Hero card
  const heroQuickTerms = MEDICAL_TERMS_DATA.filter((t) =>
    ['tachycardia', 'dyspnea', 'hypertension', 'gastritis'].includes(t.id)
  );

  const handleSelectRelated = (termName: string) => {
    const found = MEDICAL_TERMS_DATA.find(
      (t) => t.term.toLowerCase() === termName.toLowerCase()
    );
    if (found) {
      setSelectedTerm(found);
    } else {
      setSelectedTerm(null);
      setSearchTerm(termName);
      const termsEl = document.getElementById('terms');
      if (termsEl) termsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7faff] text-[#172033] font-sans">
      {/* 1. Top Bar */}
      <TopBar
        savedCount={savedTermIds.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        onOpenQuiz={() => {
          const quizEl = document.getElementById('quiz');
          if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Header */}
      <Header
        onSearchClick={() => {
          const input = document.getElementById('termSearch');
          if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }}
        savedCount={savedTermIds.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        activeSection={activeNavSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 3. Hero Section */}
        <Hero
          onSelectTerm={(term) => setSelectedTerm(term)}
          quickTerms={heroQuickTerms}
          onExploreClick={() => {
            const termsEl = document.getElementById('terms');
            if (termsEl) termsEl.scrollIntoView({ behavior: 'smooth' });
          }}
          onBrowseCategories={() => {
            const catEl = document.getElementById('categories');
            if (catEl) catEl.scrollIntoView({ behavior: 'smooth' });
          }}
          onStartQuiz={() => {
            const quizEl = document.getElementById('quiz');
            if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 4. Search Section */}
        <SearchSection
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          totalMatches={
            MEDICAL_TERMS_DATA.filter((t) => {
              if (selectedCategory !== 'All' && t.category !== selectedCategory) return false;
              if (searchTerm) {
                const q = searchTerm.toLowerCase();
                return (
                  t.term.toLowerCase().includes(q) ||
                  t.definition.toLowerCase().includes(q) ||
                  t.shortMeaning.toLowerCase().includes(q)
                );
              }
              return true;
            }).length
          }
        />

        {/* 5. Categories Grid */}
        <CategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
          }}
        />

        {/* 6. Medical Terms Grid */}
        <TermExplorer
          terms={MEDICAL_TERMS_DATA}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectTerm={(term) => setSelectedTerm(term)}
          savedTermIds={savedTermIds}
          onToggleBookmark={handleToggleBookmark}
          searchTerm={searchTerm}
        />

        {/* 7. Root & Morpheme Word Builder Lab */}
        <RootDecoder />

        {/* 8. Interactive Flashcards & Rapid Quiz */}
        <FlashcardsQuiz />

        {/* 9. Medical Ebooks & Cheat Sheets */}
        <EbooksSection />

        {/* 10. Exam Preparation Guides */}
        <ExamPreparation />
      </main>

      {/* 11. Footer */}
      <Footer />

      {/* Modal: Deep Term Detail */}
      {selectedTerm && (
        <TermDetailModal
          term={selectedTerm}
          onClose={() => setSelectedTerm(null)}
          isSaved={savedTermIds.includes(selectedTerm.id)}
          onToggleBookmark={handleToggleBookmark}
          onSelectRelatedTerm={handleSelectRelated}
        />
      )}

      {/* Drawer: Bookmarks */}
      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        savedTerms={savedTerms}
        onRemoveBookmark={handleToggleBookmark}
        onClearAll={handleClearAllBookmarks}
        onSelectTerm={(term) => setSelectedTerm(term)}
      />
    </div>
  );
}
