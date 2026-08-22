import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudyRoom3D } from '../3d/StudyRoom3D';
import {
  CheckCircle2,
  Clock,
  Calendar,
  Flame,
  BookOpen,
  ArrowRight,
  Plus,
  Sparkles,
  AlertCircle,
  Award,
  Zap,
  TrendingUp,
  FileText,
  ExternalLink,
} from 'lucide-react';

interface DashboardOverviewProps {
  onOpenNewTask: () => void;
  onOpenNewNote: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onOpenNewTask,
  onOpenNewNote,
}) => {
  const {
    user,
    tasks,
    timetable,
    dailyGoals,
    exams,
    notes,
    courses,
    toggleGoal,
    toggleTaskStatus,
    setActiveTab,
    addXP,
  } = useApp();

  const [quickMemo, setQuickMemo] = useState('');
  const [memoSaved, setMemoSaved] = useState(false);

  // Today's Day of Week (1 = Mon, ..., 7 = Sun)
  const todayDay = new Date().getDay() === 0 ? 7 : new Date().getDay();
  const dayNames = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const todayClasses = timetable
    .filter((slot) => slot.dayOfWeek === todayDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const pendingTasks = tasks.filter((t) => t.status !== 'completed');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  // Sorted upcoming exams & assignments
  const upcomingDeadlines = [...exams].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  );

  const handleSaveQuickMemo = () => {
    if (!quickMemo.trim()) return;
    setMemoSaved(true);
    addXP(20);
    setTimeout(() => {
      setMemoSaved(false);
      setQuickMemo('');
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner with 3D Cyber Room Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Scholar Greeting & Motivational Info */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-7 rounded-3xl border border-indigo-500/20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-xs font-bold text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{dayNames[todayDay]} College Schedule Active</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ready to crush your goals,{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                {user.name.split(' ')[0]}?
              </span>
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
              You have <strong>{pendingTasks.length} pending academic tasks</strong> and{' '}
              <strong>{todayClasses.length} lecture sessions</strong> scheduled for today. Maintain your{' '}
              <span className="text-amber-400 font-bold">{user.streakDays}-day streak</span> by logging your study hours!
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="pt-6 flex flex-wrap items-center gap-3 relative z-10">
            <button
              type="button"
              onClick={onOpenNewTask}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Assignment / Task</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('focus')}
              className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-indigo-500/30 text-indigo-300 font-semibold text-xs flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>Start 25m Focus Sprint</span>
            </button>

            <button
              type="button"
              onClick={onOpenNewNote}
              className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold text-xs flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-pink-400" />
              <span>Take Class Note</span>
            </button>
          </div>
        </div>

        {/* Right: 3D Interactive Study Room Model */}
        <div className="lg:col-span-5 h-64 sm:h-72 lg:h-auto">
          <StudyRoom3D className="w-full h-full min-h-[240px]" />
        </div>
      </div>

      {/* Metric Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Streak Card */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-amber-500/20 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-amber-400 animate-bounce" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">{user.streakDays} Days</div>
            <div className="text-xs text-slate-400 font-medium">Daily Goal Streak</div>
          </div>
        </div>

        {/* Tasks Progress Card */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-indigo-500/20 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">
              {completedTasks.length} / {tasks.length}
            </div>
            <div className="text-xs text-slate-400 font-medium">Tasks Completed</div>
          </div>
        </div>

        {/* Study Hours Card */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-cyan-500/20 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">
              {(user.totalStudyMinutes / 60).toFixed(1)}h
            </div>
            <div className="text-xs text-slate-400 font-medium">Total Focus Hours</div>
          </div>
        </div>

        {/* GPA Estimate Card */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-pink-500/20 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-pink-400" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">3.88 / 4.0</div>
            <div className="text-xs text-slate-400 font-medium">Target CGPA Standing</div>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Today's Schedule & Urgent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Today's Classes & Daily Goals */}
        <div className="lg:col-span-7 space-y-6">
          {/* Today's Timetable Section */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <h2 className="text-base font-bold text-white">Today's Class Schedule ({dayNames[todayDay]})</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Full Timetable</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {todayClasses.length === 0 ? (
              <div className="p-6 text-center text-slate-400 rounded-2xl bg-slate-900/40 border border-dashed border-slate-800 text-xs">
                🎉 No scheduled lectures for today! Enjoy self-study or revise upcoming tests.
              </div>
            ) : (
              <div className="space-y-3">
                {todayClasses.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-3.5 rounded-2xl glass-card-interactive flex items-center justify-between gap-4 border-l-4"
                    style={{ borderLeftColor: slot.color }}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{slot.courseCode}</span>
                        <span className="text-xs text-slate-400">• {slot.courseName}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span>📍 {slot.room}</span>
                        <span>👨‍🏫 {slot.professor}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-indigo-300">
                        {slot.startTime} - {slot.endTime}
                      </div>
                      {slot.onlineLink && (
                        <a
                          href={slot.onlineLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-cyan-400 hover:underline mt-0.5"
                        >
                          Join <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Daily Goals & Habits Section */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-bold text-white">Daily Academic Goals</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('goals')}
                className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>View Rewards & Badges</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dailyGoals.map((goal) => (
                <div
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    goal.isCompleted
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-slate-300'
                      : 'glass-card border-slate-800 hover:border-indigo-500/40'
                  }`}
                >
                  <div className="space-y-1">
                    <p
                      className={`text-xs font-medium ${
                        goal.isCompleted ? 'line-through text-slate-400' : 'text-slate-100'
                      }`}
                    >
                      {goal.title}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300">
                        +{goal.xpReward} XP
                      </span>
                      <span>🔥 {goal.streakCount}d streak</span>
                    </div>
                  </div>

                  <div className="shrink-0 pt-0.5">
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center border transition-all ${
                        goal.isCompleted
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'border-slate-600 bg-slate-900/60'
                      }`}
                    >
                      {goal.isCompleted && <CheckCircle2 className="w-4 h-4 text-slate-950" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Urgent Deadlines, Urgent Tasks & Scratchpad */}
        <div className="lg:col-span-5 space-y-6">
          {/* Urgent Exam & Assignment Deadlines */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-400" />
                <h2 className="text-base font-bold text-white">Upcoming Exams & Projects</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('exams')}
                className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>All Deadlines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {upcomingDeadlines.slice(0, 3).map((exam) => {
                const diffHours = Math.round(
                  (new Date(exam.dueDate).getTime() - Date.now()) / (1000 * 60 * 60)
                );
                const days = Math.floor(diffHours / 24);
                const hours = diffHours % 24;

                return (
                  <div
                    key={exam.id}
                    className="p-3.5 rounded-2xl glass-card border border-rose-500/20 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                          {exam.type} ({exam.weightPercent}% weight)
                        </span>
                        <h3 className="text-xs font-bold text-white mt-1.5">{exam.title}</h3>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-extrabold text-rose-400">
                          {days > 0 ? `${days}d ${hours}h` : `${hours}h left`}
                        </div>
                      </div>
                    </div>

                    {/* Syllabus Progress Bar */}
                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>Syllabus Prepared</span>
                        <span>{exam.syllabusProgress}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-rose-500 to-indigo-500 h-full rounded-full"
                          style={{ width: `${exam.syllabusProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Memo / Scratchpad Widget */}
          <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <h2 className="text-base font-bold text-white">Lecture Quick Scratchpad</h2>
              </div>
              <span className="text-[10px] text-slate-400">Auto-saves to memo</span>
            </div>

            <textarea
              rows={3}
              value={quickMemo}
              onChange={(e) => setQuickMemo(e.target.value)}
              placeholder="Jot down a quick formula, reminder, or homework question..."
              className="w-full p-3 rounded-2xl glass-input text-xs text-slate-100 placeholder-slate-500 resize-none focus:outline-none"
            />

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-emerald-400">
                {memoSaved ? '✓ Saved to active study session!' : ''}
              </span>
              <button
                type="button"
                onClick={handleSaveQuickMemo}
                className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-md transition-all cursor-pointer"
              >
                Save Memo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
