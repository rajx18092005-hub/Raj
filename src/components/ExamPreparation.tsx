import React, { useState } from 'react';
import { GraduationCap, ArrowRight, CheckCircle2, Award, BookOpen, X } from 'lucide-react';
import { EXAMS_DATA } from '../data/medicalData';
import { ExamInfo } from '../types';

export const ExamPreparation: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState<ExamInfo | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleOpenExam = (exam: ExamInfo) => {
    setSelectedExam(exam);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  return (
    <section className="py-16 md:py-20 bg-[#f7faff] border-b border-[#e4eaf2]" id="exams">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-[#0b3d91] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Competitive Nursing & Medical Examinations</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#172033] tracking-tight">
            Medical Exam Preparation
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base mt-2">
            Prepare with focused medical, nursing terminology, and question patterns tailored to specific exam boards.
          </p>
        </div>

        {/* 4 Exam Cards from user template */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EXAMS_DATA.map((exam) => (
            <div
              key={exam.id}
              onClick={() => handleOpenExam(exam)}
              className="bg-white border border-[#e4eaf2] hover:border-[#cbdcf5] rounded-2xl p-6 text-center shadow-[0_5px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(11,61,145,0.09)] transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#edf4ff] group-hover:bg-[#0b3d91]/10 text-2xl mx-auto flex items-center justify-center mb-4 transition-colors">
                  {exam.icon}
                </div>

                <h3 className="font-black text-xl text-[#0b3d91] group-hover:text-[#06265c] mb-1">
                  {exam.name}
                </h3>

                <span className="text-[11px] font-bold text-[#0ea5a8] block mb-2">
                  {exam.targetRole}
                </span>

                <p className="text-xs text-[#64748b] leading-relaxed mb-4">
                  {exam.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-xs font-black text-[#0b3d91] group-hover:text-[#0ea5a8] transition-colors">
                <span>View Study Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Exam Modal */}
        {selectedExam && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div 
              className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 text-left relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{selectedExam.icon}</span>
                  <div>
                    <h3 className="text-xl font-black text-[#0b3d91]">{selectedExam.name}</h3>
                    <p className="text-xs text-slate-500 font-semibold">{selectedExam.fullName}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedExam(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-400 mb-1">Target Position & Scope</h4>
                  <p className="text-sm font-semibold text-slate-800">{selectedExam.targetRole}</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{selectedExam.description}</p>
                </div>

                {/* High Yield Topics */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <h4 className="text-xs font-black uppercase text-[#0b3d91] mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#0ea5a8]" />
                    High-Yield Terminology Domains
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedExam.highYieldTopics.map((topic, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium bg-white p-2 rounded-lg border border-slate-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0ea5a8] shrink-0" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sample Exam Question */}
                <div className="border border-blue-200 bg-blue-50/50 rounded-2xl p-5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0b3d91] mb-2">
                    <span>Sample Practice Question</span>
                    <span className="bg-blue-100 px-2 py-0.5 rounded text-[10px]">Previous Year Pattern</span>
                  </div>
                  <p className="text-sm font-bold text-[#172033] mb-3">
                    {selectedExam.sampleQuestion.question}
                  </p>

                  <div className="space-y-2 mb-4">
                    {selectedExam.sampleQuestion.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setSelectedAnswer(i);
                          setShowExplanation(true);
                        }}
                        className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          selectedAnswer === i
                            ? i === selectedExam.sampleQuestion.correctIndex
                              ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold'
                              : 'bg-rose-100 border-rose-500 text-rose-900 font-bold'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        {String.fromCharCode(65 + i)}. {opt}
                      </button>
                    ))}
                  </div>

                  {showExplanation && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-700 animate-in fade-in duration-200">
                      <strong className="text-[#0b3d91] block mb-1">Explanation:</strong>
                      {selectedExam.sampleQuestion.explanation}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedExam(null)}
                  className="bg-[#0b3d91] text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Close Guide
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
