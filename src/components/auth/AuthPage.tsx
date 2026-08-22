import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudyBot3D, BotMode } from '../3d/StudyBot3D';
import {
  GraduationCap,
  Sparkles,
  Lock,
  Mail,
  User,
  School,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Flame,
  Zap,
} from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, signup, demoLogin } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  const [botMode, setBotMode] = useState<BotMode>('idle');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [university, setUniversity] = useState('Stanford Institute of Technology');
  const [major, setMajor] = useState('Computer Science & AI');
  const [semester, setSemester] = useState('Fall 2026 (Semester 5)');
  const [studentId, setStudentId] = useState('CS-2024-892');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBotMode('success');
    setTimeout(() => {
      if (isSignUp) {
        signup({
          name: name || 'Student Scholar',
          email: email || 'student@university.edu',
          university,
          major,
          semester,
          studentId: studentId || 'STU-9901',
          level: 1,
          xp: 100,
        });
      } else {
        login(email || 'alex.rivera@university.edu', password);
      }
    }, 600);
  };

  const handleDemoClick = () => {
    setBotMode('celebrating');
    setTimeout(() => {
      demoLogin();
    }, 500);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-[40%] right-[30%] w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
                Academia3D
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                v2.5 College Edition
              </span>
            </div>
            <p className="text-xs text-slate-400">Next-Gen College Task & Study Hub</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDemoClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Zap className="w-4 h-4 text-amber-300 animate-bounce" />
          <span>One-Click Demo Student</span>
        </button>
      </header>

      {/* Main Content Grid */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
        {/* Left Column: 3D Animated Bot & Feature Highlights */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-indigo-500/30 text-xs font-semibold text-indigo-300 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive 3D Study Robot Companion</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Master College Life with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              3D AI Productivity
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl">
            Track daily goals, manage homework & assignments with countdowns, take markdown lecture notes, organize your weekly timetable, and calculate your target GPA in one unified workspace.
          </p>

          {/* Interactive 3D Canvas Box */}
          <div className="w-full max-w-md h-72 sm:h-80 rounded-2xl glass-panel relative overflow-hidden border border-indigo-500/30 shadow-2xl shadow-indigo-950/50">
            <StudyBot3D mode={botMode} interactive={true} />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/70 border border-slate-700/50 text-[11px] text-slate-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>
                Bot Status:{' '}
                <strong className="text-indigo-300">
                  {botMode === 'typing_password'
                    ? '🛡️ Privacy Shield Active'
                    : botMode === 'typing_email'
                    ? '👀 Reading Form'
                    : botMode === 'celebrating'
                    ? '🎉 Welcome Scholar!'
                    : '✨ Ready to Assist'}
                </strong>
              </span>
            </div>
          </div>

          {/* Feature Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg pt-2">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Smart Kanban Tasks</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Class Notes Studio</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Live Timetable</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <Flame className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Goal Streak & XP</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
              <span>GPA Forecaster</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Offline Persistence</span>
            </div>
          </div>
        </div>

        {/* Right Column: Authentication Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md glass-panel p-7 sm:p-8 rounded-3xl border border-indigo-500/20 shadow-2xl relative">
            {/* Toggle Tabs */}
            <div className="flex p-1 mb-6 rounded-xl bg-slate-900/80 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setBotMode('idle');
                }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                  !isSignUp
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setBotMode('idle');
                }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                  isSignUp
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">
                {isSignUp ? 'Join Your Academic Space' : 'Welcome Back, Scholar'}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {isSignUp
                  ? 'Set up your college profile and start managing your semester.'
                  : 'Enter your credentials or click Quick Demo to test instantly.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Student Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setBotMode('typing_email')}
                        onBlur={() => setBotMode('idle')}
                        placeholder="e.g. Alex Rivera"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        University / College
                      </label>
                      <div className="relative">
                        <School className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          value={university}
                          onChange={(e) => setUniversity(e.target.value)}
                          className="w-full pl-9 pr-2 py-2.5 rounded-xl glass-input text-xs text-white focus:outline-none bg-slate-900"
                        >
                          <option value="Stanford Institute of Technology">Stanford Tech</option>
                          <option value="MIT School of Engineering">MIT Engineering</option>
                          <option value="UC Berkeley College of Science">UC Berkeley</option>
                          <option value="Harvard College of Arts & Sci">Harvard</option>
                          <option value="National University of Singapore">NUS</option>
                          <option value="Oxford Academic College">Oxford</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Major / Field
                      </label>
                      <div className="relative">
                        <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <select
                          value={major}
                          onChange={(e) => setMajor(e.target.value)}
                          className="w-full pl-9 pr-2 py-2.5 rounded-xl glass-input text-xs text-white focus:outline-none bg-slate-900"
                        >
                          <option value="Computer Science & AI">Computer Science</option>
                          <option value="Electrical Engineering">Electrical Eng</option>
                          <option value="Data Science & Math">Data Science</option>
                          <option value="Biomedical Science">Biomedical Sci</option>
                          <option value="Business Administration">Business / Econ</option>
                          <option value="Physics & Robotics">Physics & Robotics</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Semester / Year
                      </label>
                      <input
                        type="text"
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        placeholder="Fall 2026 (Sem 5)"
                        className="w-full px-3 py-2.5 rounded-xl glass-input text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Student Roll / ID
                      </label>
                      <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="CS-2024-892"
                        className="w-full px-3 py-2.5 rounded-xl glass-input text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  College Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setBotMode('typing_email')}
                    onBlur={() => setBotMode('idle')}
                    placeholder="student@university.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Password</label>
                  {!isSignUp && (
                    <span className="text-[11px] text-indigo-400 hover:underline cursor-pointer">
                      Forgot password?
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setBotMode('typing_password')}
                    onBlur={() => setBotMode('idle')}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                  <span>💡 Note:</span>
                  <span>Notice your 3D Robot covers its eyes while you type your password!</span>
                </p>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>{isSignUp ? 'Launch College Workspace' : 'Sign In to Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-800/80 text-center">
              <p className="text-xs text-slate-400 mb-3">Want to test the app without typing?</p>
              <button
                type="button"
                onClick={handleDemoClick}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/70 text-indigo-300 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>One-Click Instant Preview (Alex Rivera - CS Major)</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-4 text-center text-xs text-slate-500">
        Academia3D &copy; 2026 - Designed for University Students Worldwide. Built with Three.js WebGL & React.
      </footer>
    </div>
  );
};
