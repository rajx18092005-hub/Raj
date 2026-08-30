import React from 'react';
import { Heart, ShieldCheck, Mail, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071b3a] text-white pt-16 pb-10 border-t border-slate-800" id="contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top Grid matching template */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 text-left">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0ea5a8] to-[#0b3d91] text-white flex items-center justify-center font-black text-lg">
                MT
              </div>
              <div className="text-xl font-black tracking-tight text-white">
                MEDICOSTERM
              </div>
            </div>

            <p className="text-[#b7c4d8] text-xs sm:text-sm leading-relaxed max-w-sm">
              Medical Terminology • Medicine • Nursing Notes<br />
              <span className="text-[#38e1e4] font-semibold">Learn. Revise. Remember.</span>
            </p>

            <p className="text-xs text-slate-400 max-w-sm pt-2">
              Empowering nursing candidates, medical students, and healthcare professionals with interactive etymological word builders and exam-focused revision tools.
            </p>
          </div>

          {/* Study Links */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white mb-4">
              Study Modules
            </h3>
            <ul className="space-y-2.5 text-xs text-[#b7c4d8]">
              <li><a href="#terms" className="hover:text-white transition-colors">Medical Terms Dictionary</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">System Categories</a></li>
              <li><a href="#decoder" className="hover:text-white transition-colors">Root Word Decoder</a></li>
              <li><a href="#quiz" className="hover:text-white transition-colors">Flashcards & Quiz</a></li>
              <li><a href="#exams" className="hover:text-white transition-colors">Exam Preparation</a></li>
              <li><a href="#ebooks" className="hover:text-white transition-colors">Ebooks & Cheat Sheets</a></li>
            </ul>
          </div>

          {/* Important & Policies */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white mb-4">
              Important
            </h3>
            <ul className="space-y-2.5 text-xs text-[#b7c4d8]">
              <li><a href="#home" className="hover:text-white transition-colors">About MedicosTerm</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Medical Disclaimer</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Editorial Guidelines</a></li>
              <li><a href="mailto:contact@medicosterm.org" className="hover:text-white transition-colors flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> Support Desk</a></li>
            </ul>
          </div>

          {/* Follow Community */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white mb-4">
              Community & Social
            </h3>
            <ul className="space-y-2.5 text-xs text-[#b7c4d8]">
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">📸 Instagram (@MedicosTerm)</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">▶️ YouTube Medical Lectures</a></li>
              <li><a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">📌 Pinterest Infographics</a></li>
              <li><a href="https://t.me" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">💬 Telegram Study Group</a></li>
            </ul>
          </div>

        </div>

        {/* Medical Disclaimer Banner */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 mb-8 text-[11px] text-slate-400 flex items-start gap-3 text-left">
          <ShieldCheck className="w-5 h-5 text-[#0ea5a8] shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-200">Educational Disclaimer:</strong> MedicosTerm is created strictly for academic learning, nursing revision, and examination preparation purposes. Content is not intended to provide clinical diagnosis, treatment recommendations, or replace certified healthcare provider decisions.
          </p>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <div>
            © {new Date().getFullYear()} <span className="font-bold text-white">MEDICOSTERM</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with care for nursing and medical scholars worldwide</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
