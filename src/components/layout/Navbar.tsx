import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/audio';
import {
  GraduationCap,
  Volume2,
  VolumeX,
  Music,
  User,
  Sparkles,
  LogOut,
  Clock,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, updateProfile, logout, setIsProfileOpen, timetable, addXP } = useApp();
  const [ambientMenuOpen, setAmbientMenuOpen] = useState(false);

  // Check if there is any class happening right now
  const getCurrentClass = () => {
    const now = new Date();
    // Monday is 1, Sunday is 7
    let day = now.getDay();
    if (day === 0) day = 7;

    const currentHours = now.getHours();
    const currentMins = now.getMinutes();
    const currentTimeStr = `${String(currentHours).padStart(2, '0')}:${String(currentMins).padStart(2, '0')}`;

    const currentSlot = timetable.find((slot) => {
      return slot.dayOfWeek === day && currentTimeStr >= slot.startTime && currentTimeStr <= slot.endTime;
    });

    return currentSlot;
  };

  const currentClass = getCurrentClass();

  const handleAmbientChange = (type: 'none' | 'rain' | 'lofi' | 'cafe' | 'white_noise') => {
    updateProfile({ ambientSound: type });
    sound.setAmbientSound(type);
    setAmbientMenuOpen(false);
  };

  const nextLevelXp = user.level * 1000;
  const currentLevelProgress = Math.min(100, Math.round(((user.xp % 1000) / 1000) * 100));

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand & College Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
                Academia3D
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {user.semester}
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-[200px] sm:max-w-[320px]">
              {user.university}
            </p>
          </div>
        </div>

        {/* Center: Live Class Notification Indicator */}
        <div className="hidden lg:flex items-center">
          {currentClass ? (
            <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-xs text-indigo-200 backdrop-blur-md animate-pulse-slow">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span>
                <strong>Live Class:</strong> {currentClass.courseCode} in {currentClass.room}
              </span>
              {currentClass.onlineLink && (
                <a
                  href={currentClass.onlineLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-cyan-300 hover:text-white underline ml-1"
                >
                  Join Link <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>Study Session Active • Next class scheduled</span>
            </div>
          )}
        </div>

        {/* Right: Controls, Ambient Audio, XP Level, User Profile */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Ambient Soundscape Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setAmbientMenuOpen(!ambientMenuOpen)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                user.ambientSound !== 'none'
                  ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-300 shadow-sm'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Ambient Lo-Fi & Study Sounds"
            >
              <Music className={`w-3.5 h-3.5 ${user.ambientSound !== 'none' ? 'text-indigo-400 animate-spin' : ''}`} />
              <span className="hidden sm:inline capitalize">
                {user.ambientSound === 'none' ? 'Ambience' : user.ambientSound.replace('_', ' ')}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {ambientMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl glass-panel border border-slate-700/80 shadow-2xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-[10px] font-bold uppercase text-slate-400 px-2 py-1 tracking-wider">
                  Ambient Study Synth
                </div>
                <button
                  type="button"
                  onClick={() => handleAmbientChange('none')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                    user.ambientSound === 'none' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>Mute Ambience</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAmbientChange('rain')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                    user.ambientSound === 'rain' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>🌧️ Cozy Rainstorm</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAmbientChange('lofi')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                    user.ambientSound === 'lofi' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>🎧 Lo-Fi Chords Drone</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAmbientChange('cafe')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                    user.ambientSound === 'cafe' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>☕ Campus Coffee Shop</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAmbientChange('white_noise')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                    user.ambientSound === 'white_noise' ? 'bg-indigo-600/30 text-indigo-300' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>📻 Focus Pink Noise</span>
                </button>
              </div>
            )}
          </div>

          {/* Sound FX Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !user.soundEnabled;
              updateProfile({ soundEnabled: next });
              if (next) sound.playClick(true);
            }}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
            title={user.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {user.soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* XP & Level Badge */}
          <div
            onClick={() => addXP(50)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-indigo-500/30 cursor-pointer hover:scale-105 transition-all"
            title="Click to gain test bonus XP!"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 font-black text-[11px] flex items-center justify-center shadow-md">
              {user.level}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[11px] font-bold text-white leading-none">
                <span>Lvl {user.level}</span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </div>
              <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                <div
                  className="bg-gradient-to-r from-indigo-400 to-purple-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${currentLevelProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* User Profile Avatar */}
          <button
            type="button"
            onClick={() => setIsProfileOpen(true)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all cursor-pointer group"
          >
            <span className="text-lg">{user.avatar}</span>
            <div className="text-left hidden md:block">
              <div className="text-xs font-semibold text-slate-200 group-hover:text-white leading-tight">
                {user.name.split(' ')[0]}
              </div>
              <div className="text-[10px] text-indigo-400 leading-none">{user.studentId}</div>
            </div>
          </button>

          {/* Logout button */}
          <button
            type="button"
            onClick={logout}
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-all cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};
