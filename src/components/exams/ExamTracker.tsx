import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ExamAssignment } from '../../types';
import {
  Clock,
  AlertCircle,
  Plus,
  Trash2,
  Edit3,
  Calendar,
  Sparkles,
  X,
  MapPin,
  FileCheck,
} from 'lucide-react';

export const ExamTracker: React.FC = () => {
  const { exams, courses, addExam, updateExam, deleteExam, addXP } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<ExamAssignment | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [type, setType] = useState<ExamAssignment['type']>('midterm');
  const [dueDate, setDueDate] = useState('');
  const [weightPercent, setWeightPercent] = useState(25);
  const [locationOrPlatform, setLocationOrPlatform] = useState('Turing Hall Auditorium');
  const [syllabusProgress, setSyllabusProgress] = useState(50);
  const [notes, setNotes] = useState('');

  // Live timer tick for countdown
  const [, setTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenAddModal = () => {
    setEditingExam(null);
    setTitle('');
    setCourseId(courses[0]?.id || '');
    setType('midterm');
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    setDueDate(futureDate.toISOString().slice(0, 16));
    setWeightPercent(25);
    setLocationOrPlatform('Science Building Room 101');
    setSyllabusProgress(50);
    setNotes('');
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (exam: ExamAssignment) => {
    setEditingExam(exam);
    setTitle(exam.title);
    setCourseId(exam.courseId);
    setType(exam.type);
    setDueDate(new Date(exam.dueDate).toISOString().slice(0, 16));
    setWeightPercent(exam.weightPercent);
    setLocationOrPlatform(exam.locationOrPlatform);
    setSyllabusProgress(exam.syllabusProgress);
    setNotes(exam.notes || '');
    setIsAddModalOpen(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === courseId) || courses[0];

    if (editingExam) {
      updateExam(editingExam.id, {
        title,
        courseId: course.id,
        courseCode: course.code,
        type,
        dueDate: new Date(dueDate).toISOString(),
        weightPercent,
        locationOrPlatform,
        syllabusProgress,
        notes,
      });
    } else {
      addExam({
        title,
        courseId: course.id,
        courseCode: course.code,
        type,
        dueDate: new Date(dueDate).toISOString(),
        weightPercent,
        locationOrPlatform,
        syllabusProgress,
        notes,
      });
      addXP(50);
    }
    setIsAddModalOpen(false);
  };

  const getCountdown = (targetIso: string) => {
    const diff = new Date(targetIso).getTime() - Date.now();
    if (diff <= 0) {
      return { expired: true, text: 'Deadline Passed / Exam Active' };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      expired: false,
      days,
      hours,
      minutes,
      seconds,
      isUrgent: days < 3,
    };
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Clock className="w-6 h-6 text-rose-400" />
            <span>Exams & Major Assignment Deadlines</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Live ticking countdowns, syllabus readiness tracking, and grade weightings.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:from-rose-600 hover:to-indigo-700 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Exam / Deadline</span>
        </button>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map((exam) => {
          const course = courses.find((c) => c.id === exam.courseId);
          const countdown = getCountdown(exam.dueDate);

          return (
            <div
              key={exam.id}
              className={`p-6 rounded-3xl glass-panel border transition-all flex flex-col justify-between space-y-4 ${
                countdown.isUrgent
                  ? 'border-rose-500/50 shadow-xl shadow-rose-950/30'
                  : 'border-slate-800/90'
              }`}
            >
              {/* Top Meta Badges */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: course?.color || '#6366f1' }}
                  >
                    {exam.courseCode}
                  </span>

                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {exam.type} ({exam.weightPercent}% Grade)
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                  {exam.title}
                </h3>
              </div>

              {/* Live Countdown Display Clock */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
                {countdown.expired ? (
                  <span className="text-xs font-bold text-rose-400">
                    Deadline Completed / Today
                  </span>
                ) : (
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div>
                      <div className="text-lg sm:text-xl font-black text-rose-400 font-mono">
                        {countdown.days}
                      </div>
                      <div className="text-[9px] uppercase tracking-wider text-slate-400">Days</div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-black text-indigo-300 font-mono">
                        {countdown.hours}
                      </div>
                      <div className="text-[9px] uppercase tracking-wider text-slate-400">Hours</div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-black text-cyan-300 font-mono">
                        {countdown.minutes}
                      </div>
                      <div className="text-[9px] uppercase tracking-wider text-slate-400">Mins</div>
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-black text-emerald-400 font-mono">
                        {countdown.seconds}
                      </div>
                      <div className="text-[9px] uppercase tracking-wider text-slate-400">Secs</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Location and Notes */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{exam.locationOrPlatform}</span>
                </div>

                {exam.notes && (
                  <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800 text-[11px] text-slate-300 italic">
                    💡 {exam.notes}
                  </div>
                )}
              </div>

              {/* Syllabus Readiness Slider */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                  <span>Syllabus Prepared</span>
                  <span className="font-bold text-indigo-300">{exam.syllabusProgress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={exam.syllabusProgress}
                  onChange={(e) => updateExam(exam.id, { syllabusProgress: Number(e.target.value) })}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-400">
                  📅 {new Date(exam.dueDate).toLocaleDateString()}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(exam)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteExam(exam.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Exam Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-lg glass-panel p-6 sm:p-7 rounded-3xl border border-rose-500/30 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <span>{editingExam ? 'Edit Exam / Deadline' : 'Schedule New Exam / Project'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExam} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Exam / Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. CS 301 Final Comprehensive Exam"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Course</label>
                  <select
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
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
                    Assessment Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    <option value="midterm">Midterm Exam</option>
                    <option value="final">Final Exam</option>
                    <option value="project">Major Project / Thesis</option>
                    <option value="assignment">Heavy Assignment</option>
                    <option value="quiz">Class Quiz</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Exam Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Grade Weight (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={weightPercent}
                    onChange={(e) => setWeightPercent(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Location / Exam Hall / Submission Platform
                </label>
                <input
                  type="text"
                  value={locationOrPlatform}
                  onChange={(e) => setLocationOrPlatform(e.target.value)}
                  placeholder="e.g. Science Auditorium / Canvas"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Allowed Materials / Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. 1 cheat sheet allowed, scientific calculator permitted..."
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white resize-none focus:outline-none"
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
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white text-xs font-bold shadow-lg"
                >
                  Save Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
