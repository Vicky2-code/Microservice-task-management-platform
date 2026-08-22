import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
  Calendar,
  Flame,
  Clock,
  Calculator,
  Layers,
  Sparkles,
  Plus,
  BookOpen,
} from 'lucide-react';

interface SidebarProps {
  onOpenNewTask?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenNewTask }) => {
  const { activeTab, setActiveTab, tasks, exams, dailyGoals } = useApp();

  const pendingTasksCount = tasks.filter((t) => t.status !== 'completed').length;
  const urgentExamsCount = exams.filter((e) => {
    const diffDays = (new Date(e.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
    return diffDays <= 7 && diffDays >= 0;
  }).length;
  const activeStreak = dailyGoals.reduce((max, g) => Math.max(max, g.streakCount), 0);

  const navItems = [
    {
      id: 'dashboard',
      label: 'Study Hub',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'tasks',
      label: 'Tasks & To-Do',
      icon: CheckSquare,
      badge: pendingTasksCount > 0 ? pendingTasksCount : null,
      badgeColor: 'bg-indigo-500/30 text-indigo-300 border-indigo-500/40',
    },
    {
      id: 'notes',
      label: 'Class Notes Studio',
      icon: FileText,
      badge: null,
    },
    {
      id: 'schedule',
      label: 'Weekly Timetable',
      icon: Calendar,
      badge: null,
    },
    {
      id: 'goals',
      label: 'Daily Goals & XP',
      icon: Flame,
      badge: `${activeStreak}d 🔥`,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    },
    {
      id: 'exams',
      label: 'Exams & Deadlines',
      icon: Clock,
      badge: urgentExamsCount > 0 ? `${urgentExamsCount} soon` : null,
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    },
    {
      id: 'gpa',
      label: 'GPA & Target Forecaster',
      icon: Calculator,
      badge: null,
    },
    {
      id: 'focus',
      label: 'Pomodoro Focus Zone',
      icon: Sparkles,
      badge: '3D',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    },
    {
      id: 'flashcards',
      label: 'Flashcard Decks',
      icon: Layers,
      badge: null,
    },
  ];

  return (
    <aside className="w-full md:w-64 glass-panel border-r border-slate-800/80 p-3 sm:p-4 flex flex-col justify-between shrink-0">
      {/* Quick Action Button */}
      <div className="mb-4">
        <button
          type="button"
          onClick={() => {
            if (onOpenNewTask) onOpenNewTask();
            else setActiveTab('tasks');
          }}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Quick Create Task</span>
        </button>
      </div>

      {/* Navigation List */}
      <div className="space-y-1 overflow-y-auto flex-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5">
          Academic Modules
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/80 text-white shadow-md shadow-indigo-950/50 border border-indigo-400/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${
                    item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Academic Tip Card */}
      <div className="mt-4 p-3 rounded-2xl bg-gradient-to-br from-slate-900/90 to-indigo-950/60 border border-indigo-500/20 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-indigo-300 mb-1">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Study Companion Tip</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Break down complex homework into 25-minute Pomodoro sprints to maximize memory retention.
        </p>
      </div>
    </aside>
  );
};
