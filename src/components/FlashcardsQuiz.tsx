import React, { useState } from 'react';
import { Sparkles, RotateCw, CheckCircle2, XCircle, Volume2, ArrowRight, ArrowLeft, Award, HelpCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, MEDICAL_TERMS_DATA } from '../data/medicalData';
import { speakMedicalTerm } from '../utils/speech';

export const FlashcardsQuiz: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz'>('flashcards');

  // Flashcards State
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const currentCard = MEDICAL_TERMS_DATA[cardIndex % MEDICAL_TERMS_DATA.length];

  // Quiz State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % MEDICAL_TERMS_DATA.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + MEDICAL_TERMS_DATA.length) % MEDICAL_TERMS_DATA.length);
  };

  const handleSelectQuizOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    if (currentQuestionIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIdx((i) => i + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <section className="py-16 md:py-20 bg-[#f7faff] border-b border-[#e4eaf2]" id="quiz">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-[#ff8a00] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Active Recall & Revision</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#172033] tracking-tight">
            Flashcards & Quick Exam Quiz
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base mt-1">
            Test your clinical terminology memory before exams.
          </p>

          {/* Mode Tabs */}
          <div className="inline-flex p-1 bg-slate-200/80 rounded-2xl mt-6 shadow-2xs">
            <button
              onClick={() => setActiveTab('flashcards')}
              className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === 'flashcards'
                  ? 'bg-white text-[#0b3d91] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Interactive Flashcards
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-white text-[#0b3d91] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Rapid MCQ Quiz
            </button>
          </div>
        </div>

        {/* Tab 1: Flashcards */}
        {activeTab === 'flashcards' && (
          <div className="space-y-6">
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-[280px] sm:min-h-[320px] bg-white border-2 border-[#cbdcf5] hover:border-[#0b3d91] rounded-3xl p-8 sm:p-10 shadow-[0_12px_36px_rgba(11,61,145,0.08)] flex flex-col justify-between items-center text-center cursor-pointer transition-all duration-300 relative group"
            >
              {/* Top info */}
              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span className="font-extrabold bg-[#e9f9f9] text-[#087a7c] px-3 py-1 rounded-full uppercase">
                  {currentCard.category}
                </span>
                <span className="font-mono font-bold">
                  Card {cardIndex + 1} of {MEDICAL_TERMS_DATA.length}
                </span>
              </div>

              {/* Center Content (Front vs Back) */}
              {!isFlipped ? (
                <div className="space-y-3 py-6">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                    Term (Tap to Flip)
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-black text-[#0b3d91] tracking-tight">
                    {currentCard.term}
                  </h3>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-mono text-slate-500 italic">/{currentCard.pronunciation}/</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakMedicalTerm(currentCard.term);
                      }}
                      className="p-1 rounded-md bg-slate-100 text-[#0b3d91] hover:bg-[#0b3d91] hover:text-white transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 py-4 animate-in fade-in zoom-in-95 duration-200">
                  <span className="text-xs font-bold text-[#0ea5a8] uppercase tracking-widest block">
                    Definition & Roots
                  </span>
                  <p className="text-lg sm:text-xl font-bold text-[#172033] max-w-lg leading-snug">
                    {currentCard.shortMeaning}
                  </p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    {currentCard.definition}
                  </p>
                  {currentCard.mnemonic && (
                    <div className="inline-block bg-amber-50 border border-amber-200 text-amber-900 text-xs px-3 py-1 rounded-lg font-medium mt-2">
                      💡 {currentCard.mnemonic}
                    </div>
                  )}
                </div>
              )}

              {/* Flip Hint */}
              <div className="text-xs font-extrabold text-[#0b3d91] flex items-center gap-1.5 group-hover:scale-105 transition-transform">
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isFlipped ? 'Click to view term front' : 'Click to reveal definition'}</span>
              </div>
            </div>

            {/* Flashcard Controls */}
            <div className="flex items-center justify-between px-2">
              <button
                onClick={handlePrevCard}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white font-bold text-xs text-slate-700 hover:bg-slate-50 cursor-pointer shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              <button
                onClick={() => setCardIndex(Math.floor(Math.random() * MEDICAL_TERMS_DATA.length))}
                className="text-xs font-bold text-[#0ea5a8] hover:underline cursor-pointer"
              >
                🔀 Shuffle Random
              </button>

              <button
                onClick={handleNextCard}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0b3d91] font-bold text-xs text-white hover:bg-[#06265c] cursor-pointer shadow-xs"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Rapid Quiz */}
        {activeTab === 'quiz' && (
          <div>
            {!quizFinished ? (
              <div className="bg-white border border-[#cbdcf5] rounded-3xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(11,61,145,0.08)]">
                
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                  <span>Question {currentQuestionIdx + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span className="text-[#0b3d91]">Score: {score}/{currentQuestionIdx + (isAnswerSubmitted ? 1 : 0)}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
                  <div 
                    className="bg-[#0b3d91] h-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                {/* Question Box */}
                <div className="mb-6">
                  <span className="inline-block bg-blue-50 text-[#0b3d91] text-[11px] font-black uppercase px-2.5 py-0.5 rounded-md mb-2">
                    {currentQ.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#172033] leading-snug">
                    {currentQ.question}
                  </h3>
                </div>

                {/* Options List */}
                <div className="space-y-2.5 mb-6">
                  {currentQ.options.map((option, idx) => {
                    let optionStyle = 'border-slate-200 bg-[#fbfdff] text-slate-700 hover:border-slate-300';
                    
                    if (selectedOption === idx) {
                      optionStyle = 'border-[#0b3d91] bg-blue-50/70 text-[#0b3d91] font-bold';
                    }

                    if (isAnswerSubmitted) {
                      if (idx === currentQ.correctIndex) {
                        optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold ring-1 ring-emerald-500';
                      } else if (selectedOption === idx) {
                        optionStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-bold';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectQuizOption(idx)}
                        disabled={isAnswerSubmitted}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between text-sm cursor-pointer ${optionStyle}`}
                      >
                        <span>{option}</span>
                        {isAnswerSubmitted && idx === currentQ.correctIndex && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                        {isAnswerSubmitted && selectedOption === idx && idx !== currentQ.correctIndex && (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Rationale */}
                {isAnswerSubmitted && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 text-xs sm:text-sm text-slate-700 animate-in fade-in duration-200">
                    <strong className="text-[#0b3d91] block mb-1">Clinical Rationale:</strong>
                    {currentQ.explanation}
                  </div>
                )}

                {/* Submit / Next Button */}
                <div className="flex justify-end">
                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedOption === null}
                      className="bg-[#0b3d91] hover:bg-[#06265c] disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="bg-[#0ea5a8] hover:bg-[#0b7f81] text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>{currentQuestionIdx + 1 === QUIZ_QUESTIONS.length ? 'View Final Results' : 'Next Question'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>
            ) : (
              /* Quiz Finished Summary */
              <div className="bg-white border border-[#cbdcf5] rounded-3xl p-8 sm:p-12 text-center shadow-[0_12px_36px_rgba(11,61,145,0.08)]">
                <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 mx-auto flex items-center justify-center mb-4">
                  <Award className="w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#172033] mb-2">
                  Quiz Completed!
                </h3>
                <p className="text-slate-600 text-sm mb-6">
                  You scored <strong className="text-[#0b3d91] text-xl">{score}</strong> out of {QUIZ_QUESTIONS.length} questions ({Math.round((score / QUIZ_QUESTIONS.length) * 100)}%).
                </p>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleRestartQuiz}
                    className="bg-[#0b3d91] text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl hover:bg-[#06265c] transition-colors cursor-pointer"
                  >
                    Retake Quiz
                  </button>
                  <button
                    onClick={() => setActiveTab('flashcards')}
                    className="bg-slate-100 text-slate-800 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Back to Flashcards
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
