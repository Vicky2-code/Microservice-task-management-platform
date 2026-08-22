import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course } from '../../types';
import {
  Calculator,
  TrendingUp,
  Award,
  Plus,
  Trash2,
  Sparkles,
  HelpCircle,
  CheckCircle,
} from 'lucide-react';

const GRADE_POINTS: { [key: string]: number } = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  D: 1.0,
  F: 0.0,
};

export const GpaCalculator: React.FC = () => {
  const { courses, addCourse, updateCourse, deleteCourse, addXP } = useApp();

  const [priorCredits, setPriorCredits] = useState<number>(64);
  const [priorCgpa, setPriorCgpa] = useState<number>(3.85);
  const [targetCgpa, setTargetCgpa] = useState<number>(3.9);

  // New Course Form State
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [newCredits, setNewCredits] = useState(3);
  const [newGrade, setNewGrade] = useState('A');
  const [newColor, setNewColor] = useState('#6366f1');

  // Compute Current Semester GPA
  let totalSemCredits = 0;
  let totalSemPoints = 0;

  courses.forEach((c) => {
    const points = GRADE_POINTS[c.grade || 'A'] ?? 4.0;
    totalSemCredits += c.credits;
    totalSemPoints += c.credits * points;
  });

  const semesterGpa = totalSemCredits > 0 ? totalSemPoints / totalSemCredits : 4.0;

  // Compute Cumulative CGPA
  const totalCumulativeCredits = priorCredits + totalSemCredits;
  const totalCumulativePoints = priorCredits * priorCgpa + totalSemPoints;
  const cumulativeGpa =
    totalCumulativeCredits > 0 ? totalCumulativePoints / totalCumulativeCredits : 4.0;

  // Target GPA calculation: what GPA is needed this semester to reach target CGPA?
  // targetCGPA = (priorCredits * priorCGPA + semCredits * reqSemGPA) / (priorCredits + semCredits)
  // => reqSemGPA = (targetCGPA * (priorCredits + semCredits) - priorCredits * priorCGPA) / semCredits
  const requiredSemGpa =
    totalSemCredits > 0
      ? (targetCgpa * (priorCredits + totalSemCredits) - priorCredits * priorCgpa) / totalSemCredits
      : targetCgpa;

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newName.trim()) return;
    addCourse({
      code: newCode.trim(),
      name: newName.trim(),
      credits: newCredits,
      grade: newGrade,
      targetGrade: newGrade,
      professor: 'Faculty Instructor',
      color: newColor,
    });
    setNewCode('');
    setNewName('');
    addXP(25);
  };

  const getAcademicStanding = (gpa: number) => {
    if (gpa >= 3.9) return { title: '🌟 Summa Cum Laude / Highest Honors', color: 'text-amber-300' };
    if (gpa >= 3.7) return { title: '🥇 Magna Cum Laude / High Honors', color: 'text-indigo-300' };
    if (gpa >= 3.5) return { title: '📜 Dean\'s Honor List Standing', color: 'text-cyan-300' };
    if (gpa >= 3.0) return { title: '✅ Good Academic Standing', color: 'text-emerald-300' };
    return { title: '⚠️ Academic Advisory Standing', color: 'text-rose-400' };
  };

  const standing = getAcademicStanding(cumulativeGpa);

  return (
    <div className="space-y-6 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Calculator className="w-6 h-6 text-pink-400" />
            <span>GPA & Academic Target Forecaster</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Credit-weighted semester GPA, Cumulative CGPA, and Target Grade Estimator.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="text-slate-400">Scale:</span>
          <span className="font-bold text-indigo-300">4.0 Standard Scale</span>
        </div>
      </div>

      {/* GPA Metrics Scorecards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Semester GPA */}
        <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 space-y-2">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Current Semester GPA
          </div>
          <div className="text-4xl font-black text-white font-mono">
            {semesterGpa.toFixed(2)}{' '}
            <span className="text-sm font-normal text-slate-400">/ 4.00</span>
          </div>
          <div className="text-xs text-slate-400 pt-1">
            Based on {totalSemCredits} registered credits this term.
          </div>
        </div>

        {/* Cumulative CGPA */}
        <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 space-y-2">
          <div className="text-xs font-bold text-purple-400 uppercase tracking-wider">
            Cumulative CGPA
          </div>
          <div className="text-4xl font-black text-white font-mono">
            {cumulativeGpa.toFixed(2)}{' '}
            <span className="text-sm font-normal text-slate-400">/ 4.00</span>
          </div>
          <div className={`text-xs font-bold ${standing.color}`}>{standing.title}</div>
        </div>

        {/* Target CGPA Simulator */}
        <div className="glass-panel p-6 rounded-3xl border border-pink-500/30 space-y-2">
          <div className="text-xs font-bold text-pink-400 uppercase tracking-wider">
            Required Semester GPA
          </div>
          <div className="text-4xl font-black text-pink-300 font-mono">
            {requiredSemGpa > 4.0 ? 'N/A' : Math.max(0, requiredSemGpa).toFixed(2)}
          </div>
          <div className="text-xs text-slate-400">
            Needed to hit your target CGPA of <strong>{targetCgpa.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      {/* Prior Academics & Target Controls */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <span>Cumulative Academic History Parameters</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Prior Completed Credits
            </label>
            <input
              type="number"
              min="0"
              max="200"
              value={priorCredits}
              onChange={(e) => setPriorCredits(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Prior Cumulative GPA
            </label>
            <input
              type="number"
              min="0.0"
              max="4.0"
              step="0.01"
              value={priorCgpa}
              onChange={(e) => setPriorCgpa(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Cumulative GPA Goal
            </label>
            <input
              type="number"
              min="0.0"
              max="4.0"
              step="0.01"
              value={targetCgpa}
              onChange={(e) => setTargetCgpa(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Semester Course Roster & Grade Inputs */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <span>Current Semester Courses & Projected Grades</span>
          </h2>
          <span className="text-xs text-slate-400">Total Credits: {totalSemCredits}</span>
        </div>

        <div className="space-y-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="p-4 rounded-2xl glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4"
              style={{ borderLeftColor: course.color }}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-white">{course.code}</span>
                  <span className="text-xs text-slate-300">• {course.name}</span>
                </div>
                <div className="text-xs text-slate-400">
                  <span>Credits: {course.credits}</span> •{' '}
                  <span>Instructor: {course.professor}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Grade:</span>
                  <select
                    value={course.grade || 'A'}
                    onChange={(e) => updateCourse(course.id, { grade: e.target.value })}
                    className="px-3 py-1.5 rounded-xl glass-input text-xs font-bold text-indigo-300 bg-slate-900 focus:outline-none cursor-pointer"
                  >
                    {Object.keys(GRADE_POINTS).map((g) => (
                      <option key={g} value={g}>
                        {g} ({GRADE_POINTS[g].toFixed(1)})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => deleteCourse(course.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800"
                  title="Remove Course"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Course Form */}
        <form onSubmit={handleAddCourse} className="pt-4 border-t border-slate-800/80">
          <div className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-indigo-400" />
            <span>Add Additional Course to Term</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            <input
              type="text"
              required
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Code (e.g. CS 350)"
              className="px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
            />
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Course Name"
              className="px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none sm:col-span-2"
            />
            <input
              type="number"
              min="1"
              max="6"
              value={newCredits}
              onChange={(e) => setNewCredits(Number(e.target.value))}
              placeholder="Credits"
              className="px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              Add Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
