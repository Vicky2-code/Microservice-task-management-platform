import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Note } from '../../types';
import {
  FileText,
  Plus,
  Search,
  Pin,
  Trash2,
  Download,
  Share2,
  Mic,
  MicOff,
  Code,
  Heading,
  List,
  Bold,
  Italic,
  Sparkles,
  Eye,
  Edit,
  Tag,
  BookOpen,
} from 'lucide-react';

interface NotesStudioProps {
  initialCreateNote?: boolean;
}

export const NotesStudio: React.FC<NotesStudioProps> = ({ initialCreateNote = false }) => {
  const { notes, courses, addNote, updateNote, deleteNote, togglePinNote, addXP } = useApp();

  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');
  const [isEditing, setIsEditing] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  // Selected note
  const currentNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  // Note form state
  const [title, setTitle] = useState(currentNote?.title || '');
  const [content, setContent] = useState(currentNote?.content || '');
  const [courseId, setCourseId] = useState(currentNote?.courseId || courses[0]?.id || '');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(currentNote?.tags || []);

  // Synchronize when selectedNote changes
  React.useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setContent(currentNote.content);
      setCourseId(currentNote.courseId);
      setTags(currentNote.tags || []);
    }
  }, [selectedNoteId]);

  // Voice recording timer simulation
  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleCreateNew = () => {
    const defaultCourse = courses[0];
    const newNoteTemplate = {
      title: 'Untitled Lecture Notes',
      content: `# Lecture Title: New Subject Note\n\n## 1. Key Concepts Discussed\n- Concept A: \n- Concept B: \n\n\`\`\`python\n# Sample code snippet\nprint("Hello Scholar!")\n\`\`\`\n\n## 2. Formula & Equations\n- $E = mc^2$\n\n## 3. Homework & Follow-ups\n- [ ] Review textbook chapter\n- [ ] Complete problem set\n`,
      courseId: defaultCourse.id,
      courseCode: defaultCourse.code,
      tags: ['Lecture'],
      isPinned: false,
      summary: 'New lecture notes drafted.',
    };
    addNote(newNoteTemplate);
    setSelectedNoteId(`not_${Date.now()}`); // Will automatically select latest
  };

  const handleSaveCurrentNote = () => {
    if (!currentNote) return;
    const chosenCourse = courses.find((c) => c.id === courseId) || courses[0];
    updateNote(currentNote.id, {
      title,
      content,
      courseId: chosenCourse.id,
      courseCode: chosenCourse.code,
      tags,
    });
    addXP(10);
  };

  const insertFormatting = (prefix: string, suffix = '') => {
    setContent((prev) => `${prev}\n${prefix} ${suffix}`);
  };

  const handleToggleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
      // Append audio note simulator text
      setContent((prev) => `${prev}\n\n> 🎙️ *Audio Lecture Memo Transcribed (${recordingSeconds}s)*: Instructor emphasized this topic will appear on the midterm exam.`);
      addXP(25);
    }
  };

  const handleExportMarkdown = () => {
    if (!currentNote) return;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filter notes
  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.courseCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourseFilter === 'all' || n.courseId === selectedCourseFilter;
    return matchesSearch && matchesCourse;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-5 rounded-3xl border border-slate-800/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-pink-400" />
            <span>Class Notes Studio & Lecture Transcriber</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Markdown-formatted lecture notes, code snippets, formula support, and audio memos.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportMarkdown}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Download Markdown"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>Export .MD</span>
          </button>

          <button
            type="button"
            onClick={handleCreateNew}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Note</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Notes List & Filter (4 cols) */}
        <div className="lg:col-span-4 glass-panel p-4 rounded-3xl border border-slate-800/80 space-y-4">
          <div className="space-y-2">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes & content..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            {/* Course Filter */}
            <select
              value={selectedCourseFilter}
              onChange={(e) => setSelectedCourseFilter(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
            >
              <option value="all">All Subjects / Courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} - {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Notes list */}
          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {filteredNotes.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-xs">No notes found.</div>
            ) : (
              filteredNotes.map((note) => {
                const isSelected = note.id === selectedNoteId;
                const course = courses.find((c) => c.id === note.courseId);

                return (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNoteId(note.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-indigo-950/80 to-purple-950/80 border-indigo-500/50 shadow-md'
                        : 'glass-card border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: course?.color || '#6366f1' }}
                        >
                          {note.courseCode}
                        </span>
                        <h4 className="text-xs font-bold text-white line-clamp-1">{note.title}</h4>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePinNote(note.id);
                        }}
                        className={`p-1 rounded-lg ${
                          note.isPinned ? 'text-amber-400' : 'text-slate-500 hover:text-white'
                        }`}
                        title={note.isPinned ? 'Unpin' : 'Pin to top'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                      {note.summary || note.content.replace(/[#*`_]/g, '').slice(0, 90)}...
                    </p>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-[10px] text-slate-400">
                      <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
                      {note.tags && note.tags.length > 0 && (
                        <div className="flex gap-1">
                          {note.tags.slice(0, 2).map((t) => (
                            <span key={t} className="text-indigo-400">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Note Editor & Markdown Viewer (8 cols) */}
        <div className="lg:col-span-8 glass-panel p-5 sm:p-6 rounded-3xl border border-slate-800/80 space-y-4">
          {currentNote ? (
            <>
              {/* Note Header Details */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      handleSaveCurrentNote();
                    }}
                    placeholder="Note Title..."
                    className="text-lg sm:text-xl font-bold text-white bg-transparent border-b border-transparent focus:border-indigo-500 focus:outline-none w-full"
                  />

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsEditing(!isEditing)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        isEditing
                          ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isEditing ? <Edit className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{isEditing ? 'Editing Mode' : 'Preview Mode'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteNote(currentNote.id)}
                      className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                      title="Delete Note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Course select */}
                  <select
                    value={courseId}
                    onChange={(e) => {
                      setCourseId(e.target.value);
                      handleSaveCurrentNote();
                    }}
                    className="px-2.5 py-1 rounded-xl glass-input text-xs text-white bg-slate-900 focus:outline-none"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} - {c.name}
                      </option>
                    ))}
                  </select>

                  {/* Voice memo recorder button */}
                  <button
                    type="button"
                    onClick={handleToggleRecord}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-slate-900 hover:bg-slate-800 border border-slate-700 text-rose-400'
                    }`}
                  >
                    {isRecording ? <Mic className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    <span>{isRecording ? `Recording... (${recordingSeconds}s)` : 'Voice Memo'}</span>
                  </button>
                </div>

                {/* Markdown Formatting Toolbar */}
                {isEditing && (
                  <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-slate-900/90 border border-slate-800">
                    <button
                      type="button"
                      onClick={() => insertFormatting('## Heading')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                      title="Heading"
                    >
                      <Heading className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('**bold text**')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                      title="Bold"
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('*italic text*')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                      title="Italic"
                    >
                      <Italic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('- Bullet item')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                      title="List"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('```python\n# code\n```')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white"
                      title="Code Block"
                    >
                      <Code className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('$$E = mc^2$$')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-serif"
                      title="LaTeX Math"
                    >
                      ∑ Math
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting('- [ ] Checkbox todo')}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white text-xs"
                      title="Todo item"
                    >
                      ☑ Todo
                    </button>
                  </div>
                )}
              </div>

              {/* Editor / Preview Area */}
              {isEditing ? (
                <textarea
                  rows={18}
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    handleSaveCurrentNote();
                  }}
                  placeholder="Type your lecture notes in Markdown..."
                  className="w-full p-4 rounded-2xl glass-input text-xs sm:text-sm font-mono text-slate-100 placeholder-slate-600 resize-y focus:outline-none leading-relaxed"
                />
              ) : (
                <div className="w-full p-5 rounded-2xl glass-card border border-slate-800 min-h-[400px] text-xs sm:text-sm text-slate-200 space-y-3 leading-relaxed whitespace-pre-wrap font-sans">
                  {content}
                </div>
              )}
            </>
          ) : (
            <div className="p-12 text-center text-slate-400">
              No note selected. Click "New Note" to begin.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
