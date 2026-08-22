import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Priority, Task, TaskStatus } from '../../types';
import {
  CheckSquare,
  Plus,
  Search,
  Filter,
  Columns,
  List,
  Clock,
  Calendar,
  AlertCircle,
  Tag,
  CheckCircle2,
  Trash2,
  Edit3,
  X,
  Sparkles,
} from 'lucide-react';

interface TaskManagerProps {
  initialOpenNewModal?: boolean;
  onCloseNewModal?: () => void;
}

export const TaskManager: React.FC<TaskManagerProps> = ({
  initialOpenNewModal = false,
  onCloseNewModal,
}) => {
  const {
    tasks,
    courses,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    toggleSubtask,
  } = useApp();

  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(initialOpenNewModal);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState(courses[0]?.id || '');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['Assignment']);
  const [subtasks, setSubtasks] = useState<{ id: string; title: string; completed: boolean }[]>([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setCourseId(courses[0]?.id || '');
    setPriority('medium');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDueDate(tomorrow.toISOString().slice(0, 16));
    setEstimatedMinutes(60);
    setTags(['Assignment']);
    setSubtasks([
      { id: 'st_1', title: 'Review lecture notes & instructions', completed: false },
      { id: 'st_2', title: 'Complete draft solution', completed: false },
    ]);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || '');
    setCourseId(task.courseId);
    setPriority(task.priority);
    setDueDate(task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : '');
    setEstimatedMinutes(task.estimatedMinutes);
    setTags(task.tags || []);
    setSubtasks(task.subtasks || []);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    if (onCloseNewModal) onCloseNewModal();
  };

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;
    setSubtasks((prev) => [
      ...prev,
      { id: `st_${Date.now()}`, title: newSubtaskTitle.trim(), completed: false },
    ]);
    setNewSubtaskTitle('');
  };

  const handleRemoveSubtask = (id: string) => {
    setSubtasks((prev) => prev.filter((st) => st.id !== id));
  };

  const handleAddTag = () => {
    if (!tagInput.trim() || tags.includes(tagInput.trim())) return;
    setTags((prev) => [...prev, tagInput.trim()]);
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenCourse = courses.find((c) => c.id === courseId) || courses[0];

    if (editingTask) {
      updateTask(editingTask.id, {
        title,
        description,
        courseId: chosenCourse.id,
        courseCode: chosenCourse.code,
        courseColor: chosenCourse.color,
        priority,
        dueDate: dueDate ? new Date(dueDate).toISOString() : new Date().toISOString(),
        estimatedMinutes,
        tags,
        subtasks,
      });
    } else {
      addTask({
        title,
        description,
        courseId: chosenCourse.id,
        courseCode: chosenCourse.code,
        courseColor: chosenCourse.color,
        priority,
        status: 'todo',
        dueDate: dueDate ? new Date(dueDate).toISOString() : new Date().toISOString(),
        estimatedMinutes,
        tags,
        subtasks,
      });
    }
    handleCloseModal();
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.courseCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || t.courseId === selectedCourse;
    const matchesPriority = selectedPriority === 'all' || t.priority === selectedPriority;
    return matchesSearch && matchesCourse && matchesPriority;
  });

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'urgent':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'high':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'medium':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'low':
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const formatDueDate = (iso: string) => {
    const d = new Date(iso);
    const now = new Date();
    const diffHours = (d.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (diffHours < 0) return { text: 'Overdue', color: 'text-rose-400 font-bold' };
    if (diffHours < 24) return { text: `Due in ${Math.round(diffHours)}h`, color: 'text-amber-400 font-bold' };
    if (diffHours < 48) return { text: 'Due Tomorrow', color: 'text-indigo-300' };
    return {
      text: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      color: 'text-slate-300',
    };
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-indigo-400" />
            <span>Academic Task & Homework Engine</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Organize coursework, track subtasks, and meet submission deadlines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'kanban'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Kanban View"
            >
              <Columns className="w-4 h-4" />
              <span className="hidden sm:inline">Kanban</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'list'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="List View"
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">List</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks, courses, tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>

        {/* Course Filter */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-slate-900">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id} className="bg-slate-900">
                {c.code} - {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-slate-900">All Priorities</option>
            <option value="urgent" className="bg-slate-900">Urgent</option>
            <option value="high" className="bg-slate-900">High</option>
            <option value="medium" className="bg-slate-900">Medium</option>
            <option value="low" className="bg-slate-900">Low</option>
          </select>
        </div>
      </div>

      {/* Task Card Renderer Component */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Column: To-Do */}
          <div className="glass-panel p-4 rounded-3xl border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">To Do</h3>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                {filteredTasks.filter((t) => t.status === 'todo').length}
              </span>
            </div>

            <div className="space-y-3 min-h-[150px]">
              {filteredTasks
                .filter((t) => t.status === 'todo')
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    getPriorityColor={getPriorityColor}
                    formatDueDate={formatDueDate}
                    onToggleStatus={() => toggleTaskStatus(task.id)}
                    onToggleSubtask={(subId) => toggleSubtask(task.id, subId)}
                    onEdit={() => handleOpenEditModal(task)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))}
            </div>
          </div>

          {/* Column: In Progress */}
          <div className="glass-panel p-4 rounded-3xl border border-indigo-500/20 space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  In Progress
                </h3>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-900/60 text-indigo-300">
                {filteredTasks.filter((t) => t.status === 'in_progress').length}
              </span>
            </div>

            <div className="space-y-3 min-h-[150px]">
              {filteredTasks
                .filter((t) => t.status === 'in_progress')
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    getPriorityColor={getPriorityColor}
                    formatDueDate={formatDueDate}
                    onToggleStatus={() => toggleTaskStatus(task.id)}
                    onToggleSubtask={(subId) => toggleSubtask(task.id, subId)}
                    onEdit={() => handleOpenEditModal(task)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))}
            </div>
          </div>

          {/* Column: Completed */}
          <div className="glass-panel p-4 rounded-3xl border border-emerald-500/20 space-y-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Completed
                </h3>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300">
                {filteredTasks.filter((t) => t.status === 'completed').length}
              </span>
            </div>

            <div className="space-y-3 min-h-[150px]">
              {filteredTasks
                .filter((t) => t.status === 'completed')
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    getPriorityColor={getPriorityColor}
                    formatDueDate={formatDueDate}
                    onToggleStatus={() => toggleTaskStatus(task.id)}
                    onToggleSubtask={(subId) => toggleSubtask(task.id, subId)}
                    onEdit={() => handleOpenEditModal(task)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))}
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80 space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No tasks found matching your filter.
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isListView={true}
                getPriorityColor={getPriorityColor}
                formatDueDate={formatDueDate}
                onToggleStatus={() => toggleTaskStatus(task.id)}
                onToggleSubtask={(subId) => toggleSubtask(task.id, subId)}
                onEdit={() => handleOpenEditModal(task)}
                onDelete={() => deleteTask(task.id)}
              />
            ))
          )}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-lg glass-panel p-6 sm:p-7 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>{editingTask ? 'Edit Academic Task' : 'Create New Academic Task'}</span>
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Task / Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Implement Dijkstra Shortest Path in C++"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description & Guidelines
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Additional rubric details, file submission links, or hints..."
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs text-white resize-none focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Course / Subject
                  </label>
                  <select
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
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
                    Priority Level
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full px-3 py-2.5 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    <option value="urgent">🚨 Urgent (Due &lt; 24h)</option>
                    <option value="high">🔥 High</option>
                    <option value="medium">⚡ Medium</option>
                    <option value="low">🌱 Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Due Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Estimated Focus (Minutes)
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="600"
                    step="5"
                    value={estimatedMinutes}
                    onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Subtasks Checklist Builder */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-semibold text-slate-300">
                  Subtask Milestones & Checklist
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newSubtaskTitle}
                    onChange={(e) => setNewSubtaskTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSubtask();
                      }
                    }}
                    placeholder="Add a checklist item (press Enter)..."
                    className="flex-1 px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddSubtask}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                {subtasks.length > 0 && (
                  <div className="space-y-1.5 max-h-32 overflow-y-auto">
                    {subtasks.map((st) => (
                      <div
                        key={st.id}
                        className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300"
                      >
                        <span className="truncate">{st.title}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSubtask(st.id)}
                          className="text-slate-500 hover:text-rose-400 p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-300">Course Tags</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="e.g. Lab, Code, Exam, Essay..."
                    className="flex-1 px-3 py-2 rounded-xl glass-input text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    Tag
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-[11px] text-indigo-300"
                    >
                      <span>#{t}</span>
                      <X
                        className="w-3 h-3 hover:text-white cursor-pointer"
                        onClick={() => handleRemoveTag(t)}
                      />
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 cursor-pointer hover:scale-105 transition-all"
                >
                  {editingTask ? 'Save Changes' : 'Create Task (+30 XP)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

interface TaskCardProps {
  task: Task;
  isListView?: boolean;
  getPriorityColor: (p: Priority) => string;
  formatDueDate: (iso: string) => { text: string; color: string };
  onToggleStatus: () => void;
  onToggleSubtask: (subId: string) => void;
  onEdit: () => void;
  onDelete: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  isListView = false,
  getPriorityColor,
  formatDueDate,
  onToggleStatus,
  onToggleSubtask,
  onEdit,
  onDelete,
}) => {
  const isCompleted = task.status === 'completed';
  const dueInfo = formatDueDate(task.dueDate);
  const completedSubtasksCount = task.subtasks.filter((st) => st.completed).length;

  return (
    <div
      className={`p-4 rounded-2xl glass-card-interactive border transition-all ${
        isCompleted
          ? 'opacity-70 bg-slate-900/40 border-slate-800'
          : 'border-slate-800/90 hover:border-indigo-500/40'
      } ${isListView ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-4' : 'space-y-3'}`}
    >
      <div className="space-y-2 flex-1">
        {/* Top Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white shadow-sm"
            style={{ backgroundColor: task.courseColor }}
          >
            {task.courseCode}
          </span>
          <span
            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getPriorityColor(
              task.priority
            )}`}
          >
            {task.priority}
          </span>
          <span className={`text-[11px] flex items-center gap-1 ${dueInfo.color}`}>
            <Clock className="w-3 h-3" />
            <span>{dueInfo.text}</span>
          </span>
        </div>

        {/* Task Title */}
        <h4
          className={`text-xs sm:text-sm font-bold text-white leading-snug ${
            isCompleted ? 'line-through text-slate-400' : ''
          }`}
        >
          {task.title}
        </h4>

        {task.description && (
          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Subtasks Progress */}
        {task.subtasks.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
              <span>Subtasks Checklist</span>
              <span>
                {completedSubtasksCount} / {task.subtasks.length}
              </span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-indigo-500 h-full rounded-full transition-all"
                style={{
                  width: `${(completedSubtasksCount / task.subtasks.length) * 100}%`,
                }}
              />
            </div>

            {/* Subtask Checkboxes */}
            <div className="space-y-1 pt-1">
              {task.subtasks.map((st) => (
                <label
                  key={st.id}
                  className="flex items-center gap-2 text-[11px] text-slate-300 hover:text-white cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={st.completed}
                    onChange={() => onToggleSubtask(st.id)}
                    className="w-3.5 h-3.5 rounded bg-slate-800 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                  <span className={st.completed ? 'line-through text-slate-500' : ''}>
                    {st.title}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {task.tags.map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div
        className={`flex items-center gap-2 pt-2 sm:pt-0 ${
          isListView ? 'justify-end shrink-0' : 'justify-between border-t border-slate-800/80 pt-3'
        }`}
      >
        <button
          type="button"
          onClick={onToggleStatus}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
            isCompleted
              ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              : 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Mark Pending' : 'Complete'}</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onEdit}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            title="Edit Task"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-all cursor-pointer"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
