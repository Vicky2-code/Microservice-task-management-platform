import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DailyGoal } from '../../types';
import {
  Flame,
  Sparkles,
  CheckCircle2,
  Plus,
  Trash2,
  Trophy,
  Award,
  Zap,
  Target,
  X,
  TrendingUp,
} from 'lucide-react';

export const DailyGoals: React.FC = () => {
  const { user, dailyGoals, toggleGoal, addGoal, deleteGoal, achievements, addXP } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'study' | 'assignment' | 'health' | 'college'>('study');
  const [targetMinutes, setTargetMinutes] = useState(60);
  const [xpReward, setXpReward] = useState(100);

  const completedCount = dailyGoals.filter((g) => g.isCompleted).length;
  const completionPercent =
    dailyGoals.length > 0 ? Math.round((completedCount / dailyGoals.length) * 100) : 0;

  const nextLevelXp = user.level * 1000;
  const currentXpInLevel = user.xp % 1000;
  const xpPercent = Math.min(100, Math.round((currentXpInLevel / 1000) * 100));

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addGoal({
      title: title.trim(),
      category,
      targetMinutes: targetMinutes || undefined,
      isCompleted: false,
      streakCount: 0,
      xpReward,
    });
    setIsAddModalOpen(false);
    setTitle('');
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'study':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'assignment':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      case 'health':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'college':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Flame className="w-6 h-6 text-amber-400" />
            <span>Daily Academic Goals & Scholar XP Hub</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Build consistent study habits, boost your streak, and earn university rewards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Daily Goal</span>
        </button>
      </div>

      {/* Gamification Level & Streak Banner */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Level Progression Card (7 cols) */}
        <div className="md:col-span-7 glass-panel p-6 rounded-3xl border border-amber-500/30 relative overflow-hidden space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-yellow-300 flex items-center justify-center text-slate-950 font-black text-2xl shadow-lg shadow-amber-500/30">
                {user.level}
              </div>
              <div>
                <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Academic Rank
                </div>
                <h2 className="text-xl font-extrabold text-white">
                  Level {user.level} Scholar
                </h2>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-400 font-medium">Total Lifetime XP</div>
              <div className="text-lg font-black text-amber-300">{user.xp.toLocaleString()} XP</div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
              <span>Next Rank Milestone: Level {user.level + 1}</span>
              <span>{currentXpInLevel} / 1000 XP</span>
            </div>
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-300 h-full rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Today's Streak & Completion Meter (5 cols) */}
        <div className="md:col-span-5 glass-panel p-6 rounded-3xl border border-slate-800/80 flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <Flame className="w-4 h-4 animate-bounce" />
              <span>Current Streak</span>
            </div>
            <div className="text-3xl font-black text-white">{user.streakDays} Days</div>
            <p className="text-[11px] text-slate-400">
              {completedCount} of {dailyGoals.length} goals achieved today ({completionPercent}%)
            </p>
          </div>

          {/* Circular Progress Meter */}
          <div className="relative w-20 h-20 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-amber-400 transition-all duration-500"
                strokeDasharray={`${completionPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute font-black text-sm text-white">{completionPercent}%</span>
          </div>
        </div>
      </div>

      {/* Daily Goals List */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-400" />
            <span>Today's Target Habits & Objectives</span>
          </h2>
          <span className="text-xs text-slate-400">Click any goal to toggle completion</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {dailyGoals.map((goal) => (
            <div
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 select-none ${
                goal.isCompleted
                  ? 'bg-emerald-950/25 border-emerald-500/40'
                  : 'glass-card border-slate-800 hover:border-amber-500/40'
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getCategoryBadge(
                      goal.category
                    )}`}
                  >
                    {goal.category}
                  </span>
                  <span className="text-[11px] font-bold text-amber-300">
                    +{goal.xpReward} XP
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    🔥 {goal.streakCount}d
                  </span>
                </div>

                <p
                  className={`text-xs sm:text-sm font-semibold ${
                    goal.isCompleted ? 'line-through text-slate-400' : 'text-white'
                  }`}
                >
                  {goal.title}
                </p>

                {goal.targetMinutes && (
                  <p className="text-[11px] text-slate-400">
                    Target: {goal.targetMinutes} minutes of focused activity
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div
                  className={`w-6 h-6 rounded-xl flex items-center justify-center border transition-all ${
                    goal.isCompleted
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md'
                      : 'border-slate-600 bg-slate-900/60'
                  }`}
                >
                  {goal.isCompleted && <CheckCircle2 className="w-4 h-4 text-slate-950" />}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteGoal(goal.id);
                  }}
                  className="p-1 rounded-lg text-slate-500 hover:text-rose-400"
                  title="Remove Goal"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Achievements / Trophy Room */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold text-white">Scholar Achievements & Milestones</h2>
          </div>
          <span className="text-xs text-amber-400 font-semibold">Unlock for bonus XP</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border space-y-2 ${
                ach.unlocked
                  ? 'bg-gradient-to-br from-amber-950/20 to-indigo-950/30 border-amber-500/40 shadow-lg'
                  : 'glass-card border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{ach.icon}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    ach.unlocked
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {ach.unlocked ? 'Unlocked' : 'In Progress'}
                </span>
              </div>

              <div>
                <h3 className="text-xs font-bold text-white">{ach.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              {/* Progress */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Progress</span>
                  <span>
                    {ach.progress} / {ach.maxProgress}
                  </span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full rounded-full"
                    style={{
                      width: `${Math.min(100, (ach.progress / ach.maxProgress) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Goal Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-amber-500/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Create New Daily Habit Goal</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Goal Title / Habit *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Read 2 academic research papers"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    <option value="study">📚 Deep Study</option>
                    <option value="assignment">📝 Assignment</option>
                    <option value="health">💧 Health & Breaks</option>
                    <option value="college">🎓 Campus Activities</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    XP Reward
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={xpReward}
                    onChange={(e) => setXpReward(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Target Duration (Minutes, Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  max="480"
                  value={targetMinutes}
                  onChange={(e) => setTargetMinutes(Number(e.target.value))}
                  placeholder="e.g. 60"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold shadow-lg"
                >
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
