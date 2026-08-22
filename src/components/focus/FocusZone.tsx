import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { FocusSphere3D } from '../3d/FocusSphere3D';
import { sound } from '../../utils/audio';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Music,
  Clock,
  Sparkles,
  Zap,
  CheckCircle2,
  Volume2,
  AlertTriangle,
} from 'lucide-react';

export const FocusZone: React.FC = () => {
  const { user, updateProfile, logStudySession, addXP } = useApp();

  const [mode, setMode] = useState<'pomodoro' | 'deep' | 'custom'>('pomodoro');
  const [isBreak, setIsBreak] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Time durations in seconds
  const [focusDuration, setFocusDuration] = useState(25 * 60);
  const [breakDuration, setBreakDuration] = useState(5 * 60);
  const [timeLeft, setTimeLeft] = useState(25 * 60);

  // Distraction notes during session
  const [distractionText, setDistractionText] = useState('');
  const [distractionList, setDistractionList] = useState<string[]>([]);

  // Soundscape
  const [currentAmbience, setCurrentAmbience] = useState<'none' | 'rain' | 'lofi' | 'cafe' | 'white_noise'>(
    user.ambientSound || 'none'
  );

  // Switch modes
  const handleModeChange = (newMode: 'pomodoro' | 'deep' | 'custom') => {
    setIsActive(false);
    setMode(newMode);
    setIsBreak(false);

    if (newMode === 'pomodoro') {
      setFocusDuration(25 * 60);
      setBreakDuration(5 * 60);
      setTimeLeft(25 * 60);
    } else if (newMode === 'deep') {
      setFocusDuration(50 * 60);
      setBreakDuration(10 * 60);
      setTimeLeft(50 * 60);
    } else {
      setFocusDuration(45 * 60);
      setBreakDuration(10 * 60);
      setTimeLeft(45 * 60);
    }
  };

  // Timer Tick Engine
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Completed interval!
      sound.playTimerAlert(user.soundEnabled);
      if (!isBreak) {
        // Finished focus sprint
        const studiedMins = Math.round(focusDuration / 60);
        logStudySession(studiedMins);
        setIsBreak(true);
        setTimeLeft(breakDuration);
      } else {
        // Finished break
        setIsBreak(false);
        setTimeLeft(focusDuration);
      }
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak, focusDuration, breakDuration]);

  const handleToggleTimer = () => {
    sound.playClick(user.soundEnabled);
    setIsActive(!isActive);
  };

  const handleResetTimer = () => {
    sound.playClick(user.soundEnabled);
    setIsActive(false);
    setTimeLeft(isBreak ? breakDuration : focusDuration);
  };

  const handleSkip = () => {
    sound.playClick(user.soundEnabled);
    setIsActive(false);
    if (!isBreak) {
      setIsBreak(true);
      setTimeLeft(breakDuration);
    } else {
      setIsBreak(false);
      setTimeLeft(focusDuration);
    }
  };

  const handleAmbientSelect = (type: 'none' | 'rain' | 'lofi' | 'cafe' | 'white_noise') => {
    setCurrentAmbience(type);
    updateProfile({ ambientSound: type });
    sound.setAmbientSound(type);
  };

  const handleAddDistraction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!distractionText.trim()) return;
    setDistractionList((prev) => [distractionText.trim(), ...prev]);
    setDistractionText('');
  };

  const totalCurrentDuration = isBreak ? breakDuration : focusDuration;
  const progressPercent = Math.min(100, Math.max(0, ((totalCurrentDuration - timeLeft) / totalCurrentDuration) * 100));

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <span>Pomodoro Deep Focus Zone & Lo-Fi Synthesizer</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Synchronized 3D focus sphere, ambient audio soundscapes, and distraction parking lot.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            type="button"
            onClick={() => handleModeChange('pomodoro')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'pomodoro' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            25/5 Classic
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('deep')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'deep' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            50/10 Deep Study
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('custom')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'custom' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Custom
          </button>
        </div>
      </div>

      {/* Main Focus Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Center Timer & 3D Focus Sphere (7 cols) */}
        <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-indigo-500/30 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 w-full h-1 bg-slate-800">
            <div
              className={`h-full transition-all duration-500 ${
                isBreak
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Status Badge */}
          <div
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              isBreak
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isActive ? 'animate-ping' : ''
              } ${isBreak ? 'bg-emerald-400' : 'bg-indigo-400'}`}
            />
            <span>{isBreak ? '☕ Rest & Hydration Break' : '🧠 Deep Academic Focus Sprint'}</span>
          </div>

          {/* 3D Focus Sphere Canvas */}
          <FocusSphere3D
            isActive={isActive}
            isBreak={isBreak}
            progress={progressPercent / 100}
            className="w-48 h-48 sm:w-56 sm:h-56"
          />

          {/* Big Time Display */}
          <div className="space-y-1">
            <div className="text-6xl sm:text-7xl font-black text-white font-mono tracking-tight">
              {formatTime(timeLeft)}
            </div>
            <p className="text-xs text-slate-400 font-medium">
              {isActive ? 'Session in progress...' : 'Ready to begin when you are.'}
            </p>
          </div>

          {/* Timer Action Buttons */}
          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleResetTimer}
              className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleToggleTimer}
              className={`px-8 py-4 rounded-2xl font-bold text-sm text-white shadow-xl flex items-center gap-2.5 transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                isActive
                  ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-500/25'
                  : 'bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 shadow-indigo-500/30'
              }`}
            >
              {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isActive ? 'Pause Sprint' : 'Start Focus Sprint'}</span>
            </button>

            <button
              type="button"
              onClick={handleSkip}
              className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
              title="Skip to next phase"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Column: Ambient Synthesizer & Distraction Notepad (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Ambient Soundscapes Synthesizer */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-indigo-400" />
                <h2 className="text-base font-bold text-white">Synthesized Ambient Audio</h2>
              </div>
              <span className="text-[10px] text-indigo-300 font-semibold px-2 py-0.5 rounded bg-indigo-500/20">
                Web Audio API
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'none', label: '🔇 Silent Mode' },
                { id: 'rain', label: '🌧️ Cozy Rainstorm' },
                { id: 'lofi', label: '🎧 Lo-Fi Chords' },
                { id: 'cafe', label: '☕ Campus Cafe' },
                { id: 'white_noise', label: '📻 Focus Noise' },
              ].map((amb) => {
                const isSelected = currentAmbience === amb.id;
                return (
                  <button
                    key={amb.id}
                    type="button"
                    onClick={() => handleAmbientSelect(amb.id as any)}
                    className={`p-3 rounded-2xl text-xs font-semibold text-left transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md'
                        : 'glass-card border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {amb.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Distraction Parking Lot */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  Distraction Parking Lot
                </h3>
              </div>
              <span className="text-[10px] text-slate-400">Jot it down & stay in flow</span>
            </div>

            <form onSubmit={handleAddDistraction} className="flex gap-2">
              <input
                type="text"
                value={distractionText}
                onChange={(e) => setDistractionText(e.target.value)}
                placeholder="Sudden thought / unrelated idea..."
                className="flex-1 px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Park
              </button>
            </form>

            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {distractionList.length === 0 ? (
                <div className="text-[11px] text-slate-500 italic text-center py-2">
                  No distractions logged yet. Pure focus!
                </div>
              ) : (
                distractionList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-300"
                  >
                    • {item}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
