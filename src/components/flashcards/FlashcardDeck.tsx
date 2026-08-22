import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FlashcardDeck as DeckType } from '../../types';
import {
  Layers,
  RotateCw,
  Plus,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Sparkles,
  Award,
  X,
  BookOpen,
} from 'lucide-react';

export const FlashcardDeck: React.FC = () => {
  const { flashcardDecks, courses, addFlashcard, addFlashcardDeck, addXP } = useApp();

  const [selectedDeckId, setSelectedDeckId] = useState<string>(flashcardDecks[0]?.id || '');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [isAddDeckOpen, setIsAddDeckOpen] = useState(false);

  // Form State
  const [cardFront, setCardFront] = useState('');
  const [cardBack, setCardBack] = useState('');
  const [deckTitle, setDeckTitle] = useState('');
  const [deckDesc, setDeckDesc] = useState('');
  const [deckCourseId, setDeckCourseId] = useState(courses[0]?.id || '');

  const activeDeck = flashcardDecks.find((d) => d.id === selectedDeckId) || flashcardDecks[0];
  const activeCards = activeDeck?.cards || [];
  const currentCard = activeCards[currentCardIndex];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % activeCards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + activeCards.length) % activeCards.length);
  };

  const handleConfidence = (diff: 'easy' | 'medium' | 'hard') => {
    addXP(diff === 'easy' ? 30 : diff === 'medium' ? 20 : 10);
    handleNextCard();
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardFront.trim() || !cardBack.trim() || !activeDeck) return;
    addFlashcard(activeDeck.id, cardFront.trim(), cardBack.trim());
    setCardFront('');
    setCardBack('');
    setIsAddCardOpen(false);
  };

  const handleAddDeckSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deckTitle.trim()) return;
    addFlashcardDeck({
      courseId: deckCourseId,
      title: deckTitle.trim(),
      description: deckDesc.trim(),
      cards: [
        {
          id: `fc_${Date.now()}`,
          deckId: `deck_${Date.now()}`,
          front: 'Sample Question: What is this concept?',
          back: 'Sample Answer: This is the verified answer for quick recall.',
          difficulty: 'medium',
        },
      ],
    });
    setDeckTitle('');
    setDeckDesc('');
    setIsAddDeckOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-400" />
            <span>Interactive 3D Flashcard Revision Decks</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Active recall and spaced repetition for midterm & finals mastery.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAddDeckOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Deck</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAddCardOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Card</span>
          </button>
        </div>
      </div>

      {/* Deck Selector Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
        {flashcardDecks.map((deck) => {
          const isSelected = deck.id === activeDeck?.id;
          const course = courses.find((c) => c.id === deck.courseId);

          return (
            <button
              key={deck.id}
              type="button"
              onClick={() => {
                setSelectedDeckId(deck.id);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className={`p-3.5 rounded-2xl border text-left shrink-0 transition-all cursor-pointer min-w-[200px] ${
                isSelected
                  ? 'bg-gradient-to-br from-indigo-950/90 to-purple-950/80 border-indigo-500/50 shadow-lg'
                  : 'glass-card border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-[10px] font-bold text-indigo-300">{course?.code || 'Course'}</div>
              <div className="text-xs font-bold text-white line-clamp-1 mt-0.5">{deck.title}</div>
              <div className="text-[10px] text-slate-400 mt-1">{deck.cards.length} flashcards</div>
            </button>
          );
        })}
      </div>

      {/* Active Deck Study View */}
      {currentCard ? (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Deck: <strong className="text-white">{activeDeck.title}</strong>
            </span>
            <span>
              Card {currentCardIndex + 1} of {activeCards.length}
            </span>
          </div>

          {/* 3D Flip Card Container */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[300px] sm:min-h-[340px] rounded-3xl glass-panel border border-indigo-500/30 p-8 flex flex-col justify-between items-center text-center cursor-pointer relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-indigo-500/60 select-none"
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="w-full flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-slate-900 text-indigo-300 border border-slate-800">
                {isFlipped ? '💡 Answer / Solution' : '❓ Prompt / Question'}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <RotateCw className="w-3 h-3" />
                <span>Click to Flip</span>
              </span>
            </div>

            <div className="my-auto py-6">
              <div className="text-lg sm:text-xl font-bold text-white leading-relaxed max-w-lg whitespace-pre-wrap">
                {isFlipped ? currentCard.back : currentCard.front}
              </div>
            </div>

            <div className="text-[11px] text-slate-400">
              {isFlipped ? 'How well did you know this?' : 'Think of your answer before flipping'}
            </div>
          </div>

          {/* Confidence Actions & Card Navigation */}
          {isFlipped ? (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleConfidence('hard')}
                  className="py-3 rounded-2xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Hard (+10 XP)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleConfidence('medium')}
                  className="py-3 rounded-2xl bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Good (+20 XP)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleConfidence('easy')}
                  className="py-3 rounded-2xl bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Easy (+30 XP)</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevCard}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold shadow-md cursor-pointer hover:scale-105 transition-all"
              >
                Reveal Answer
              </button>

              <button
                type="button"
                onClick={handleNextCard}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400 glass-panel rounded-3xl">
          No flashcards in this deck yet. Click "Add Card" to create your first review question!
        </div>
      )}

      {/* Add Card Modal */}
      {isAddCardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Add Revision Flashcard</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsAddCardOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCardSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Question / Concept Front *
                </label>
                <textarea
                  rows={3}
                  required
                  value={cardFront}
                  onChange={(e) => setCardFront(e.target.value)}
                  placeholder="e.g. What is the time complexity of Bellman-Ford?"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white resize-none focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Answer / Solution Back *
                </label>
                <textarea
                  rows={3}
                  required
                  value={cardBack}
                  onChange={(e) => setCardBack(e.target.value)}
                  placeholder="e.g. O(V * E). It detects negative weight cycles."
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white resize-none focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddCardOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold shadow-lg"
                >
                  Save Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Deck Modal */}
      {isAddDeckOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Create New Revision Deck</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsAddDeckOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDeckSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Deck Title *
                </label>
                <input
                  type="text"
                  required
                  value={deckTitle}
                  onChange={(e) => setDeckTitle(e.target.value)}
                  placeholder="e.g. CS 340 OS Concurrency & Deadlocks"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Course</label>
                <select
                  value={deckCourseId}
                  onChange={(e) => setDeckCourseId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={deckDesc}
                  onChange={(e) => setDeckDesc(e.target.value)}
                  placeholder="Key topics and chapters included..."
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddDeckOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold shadow-lg"
                >
                  Create Deck
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
