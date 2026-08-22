import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TimetableSlot } from '../../types';
import {
  Calendar,
  Clock,
  Plus,
  Trash2,
  ExternalLink,
  MapPin,
  User,
  X,
  Sparkles,
  Layers,
} from 'lucide-react';

export const Timetable: React.FC = () => {
  const { timetable, courses, addTimetableSlot, deleteTimetableSlot } = useApp();

  const [selectedDay, setSelectedDay] = useState<number>(1); // 1 = Mon
  const [viewMode, setViewMode] = useState<'grid' | 'day'>('grid');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('11:30');
  const [room, setRoom] = useState('Turing Hall 304');
  const [professor, setProfessor] = useState('Dr. Evelyn Vance');
  const [locationType, setLocationType] = useState<'in_person' | 'online' | 'hybrid'>('in_person');
  const [onlineLink, setOnlineLink] = useState('');

  const days = [
    { num: 1, name: 'Monday' },
    { num: 2, name: 'Tuesday' },
    { num: 3, name: 'Wednesday' },
    { num: 4, name: 'Thursday' },
    { num: 5, name: 'Friday' },
    { num: 6, name: 'Saturday' },
    { num: 7, name: 'Sunday' },
  ];

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === courseId) || courses[0];
    addTimetableSlot({
      courseId: course.id,
      courseCode: course.code,
      courseName: course.name,
      color: course.color,
      dayOfWeek,
      startTime,
      endTime,
      room,
      professor: professor || course.professor,
      locationType,
      onlineLink: onlineLink.trim() || undefined,
    });
    setIsAddModalOpen(false);
  };

  // Get current active live slot
  const now = new Date();
  let currentDay = now.getDay();
  if (currentDay === 0) currentDay = 7;
  const currentHours = now.getHours();
  const currentMins = now.getMinutes();
  const currentTimeStr = `${String(currentHours).padStart(2, '0')}:${String(currentMins).padStart(2, '0')}`;

  const isCurrentSlot = (slot: TimetableSlot) => {
    return slot.dayOfWeek === currentDay && currentTimeStr >= slot.startTime && currentTimeStr <= slot.endTime;
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-cyan-400" />
            <span>Weekly College Class Timetable</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Coordinate lecture hours, lab halls, and online meet links.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Weekly Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'day' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Day Focus
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Lecture Slot</span>
          </button>
        </div>
      </div>

      {/* Day Selector Tabs (For mobile / Day View) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {days.map((day) => {
          const isToday = day.num === currentDay;
          const isSelected = day.num === selectedDay;
          const slotsCount = timetable.filter((s) => s.dayOfWeek === day.num).length;

          return (
            <button
              key={day.num}
              type="button"
              onClick={() => setSelectedDay(day.num)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg border border-indigo-400/30'
                  : 'glass-card border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{day.name}</span>
              {isToday && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" title="Today" />
              )}
              <span className="px-1.5 py-0.5 rounded-full bg-slate-900/60 text-[10px] font-normal">
                {slotsCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid or Day View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {days.slice(0, 5).map((day) => {
            const isToday = day.num === currentDay;
            const daySlots = timetable
              .filter((s) => s.dayOfWeek === day.num)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            return (
              <div
                key={day.num}
                className={`glass-panel p-4 rounded-3xl border space-y-3 ${
                  isToday ? 'border-indigo-500/40 bg-indigo-950/20' : 'border-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    {day.name}
                    {isToday && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        TODAY
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">{daySlots.length} classes</span>
                </div>

                <div className="space-y-3 min-h-[300px]">
                  {daySlots.length === 0 ? (
                    <div className="p-4 text-center text-slate-500 text-[11px] italic">
                      No classes scheduled
                    </div>
                  ) : (
                    daySlots.map((slot) => {
                      const isLive = isCurrentSlot(slot);

                      return (
                        <div
                          key={slot.id}
                          className={`p-3.5 rounded-2xl glass-card border transition-all relative overflow-hidden ${
                            isLive
                              ? 'border-emerald-500 bg-emerald-950/30 shadow-lg shadow-emerald-950/40'
                              : 'border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div
                            className="absolute top-0 left-0 bottom-0 w-1.5"
                            style={{ backgroundColor: slot.color }}
                          />

                          <div className="space-y-1.5 pl-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-xs text-white">
                                {slot.courseCode}
                              </span>
                              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                                {slot.startTime}
                              </span>
                            </div>

                            <p className="text-[11px] text-slate-300 line-clamp-1 font-medium">
                              {slot.courseName}
                            </p>

                            <div className="text-[10px] text-slate-400 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              <span>{slot.room}</span>
                            </div>

                            <div className="text-[10px] text-slate-400 flex items-center gap-1">
                              <User className="w-3 h-3 text-slate-400" />
                              <span className="truncate">{slot.professor}</span>
                            </div>

                            <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                              {slot.onlineLink ? (
                                <a
                                  href={slot.onlineLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                                >
                                  Join Link <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              ) : (
                                <span className="text-[10px] text-slate-500">In-Person</span>
                              )}

                              <button
                                type="button"
                                onClick={() => deleteTimetableSlot(slot.id)}
                                className="text-slate-500 hover:text-rose-400 p-1"
                                title="Remove Class"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Day Focus View */
        <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-4">
          <h2 className="text-base font-bold text-white">
            Schedule for {days.find((d) => d.num === selectedDay)?.name}
          </h2>

          <div className="space-y-3">
            {timetable
              .filter((s) => s.dayOfWeek === selectedDay)
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((slot) => (
                <div
                  key={slot.id}
                  className="p-4 rounded-2xl glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4"
                  style={{ borderLeftColor: slot.color }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{slot.courseCode}</span>
                      <span className="text-xs text-slate-300">• {slot.courseName}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>📍 Room: {slot.room}</span>
                      <span>👨‍🏫 Instructor: {slot.professor}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-bold text-indigo-300 font-mono">
                        {slot.startTime} - {slot.endTime}
                      </div>
                      {slot.onlineLink && (
                        <a
                          href={slot.onlineLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline"
                        >
                          Meeting Room <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteTimetableSlot(slot.id)}
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-400 bg-slate-900"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Add Slot Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>Add Lecture / Class Slot</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSlot} className="space-y-3">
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Day</label>
                  <select
                    value={dayOfWeek}
                    onChange={(e) => setDayOfWeek(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    {days.map((d) => (
                      <option key={d.num} value={d.num}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Location Type
                  </label>
                  <select
                    value={locationType}
                    onChange={(e) => setLocationType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    <option value="in_person">In-Person Class</option>
                    <option value="online">Online Meeting</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Classroom / Hall
                </label>
                <input
                  type="text"
                  required
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  placeholder="e.g. Turing Hall 304"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Professor / Instructor
                </label>
                <input
                  type="text"
                  value={professor}
                  onChange={(e) => setProfessor(e.target.value)}
                  placeholder="e.g. Dr. Evelyn Vance"
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Online Zoom / Google Meet Link (Optional)
                </label>
                <input
                  type="url"
                  value={onlineLink}
                  onChange={(e) => setOnlineLink(e.target.value)}
                  placeholder="https://meet.google.com/xyz"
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
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold shadow-lg cursor-pointer"
                >
                  Add Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
