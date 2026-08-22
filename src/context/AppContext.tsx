import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  UserProfile,
  Task,
  Note,
  Course,
  TimetableSlot,
  DailyGoal,
  ExamAssignment,
  FlashcardDeck,
  Achievement,
  TaskStatus,
} from '../types';
import {
  INITIAL_USER,
  INITIAL_TASKS,
  INITIAL_NOTES,
  INITIAL_COURSES,
  INITIAL_TIMETABLE,
  INITIAL_DAILY_GOALS,
  INITIAL_EXAMS,
  INITIAL_FLASHCARDS,
  INITIAL_ACHIEVEMENTS,
} from '../data/mockData';
import { sound } from '../utils/audio';

interface AppContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;

  // Auth Methods
  login: (email: string, password?: string) => boolean;
  signup: (data: Partial<UserProfile>, password?: string) => boolean;
  logout: () => void;
  demoLogin: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;

  // Task Operations
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;

  // Notes Operations
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;

  // Course Operations
  courses: Course[];
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;

  // Timetable Operations
  timetable: TimetableSlot[];
  addTimetableSlot: (slot: Omit<TimetableSlot, 'id'>) => void;
  deleteTimetableSlot: (id: string) => void;

  // Daily Goals Operations
  dailyGoals: DailyGoal[];
  toggleGoal: (id: string) => void;
  addGoal: (goal: Omit<DailyGoal, 'id'>) => void;
  deleteGoal: (id: string) => void;

  // Exam Operations
  exams: ExamAssignment[];
  addExam: (exam: Omit<ExamAssignment, 'id'>) => void;
  updateExam: (id: string, exam: Partial<ExamAssignment>) => void;
  deleteExam: (id: string) => void;

  // Flashcards
  flashcardDecks: FlashcardDeck[];
  addFlashcardDeck: (deck: Omit<FlashcardDeck, 'id'>) => void;
  addFlashcard: (deckId: string, front: string, back: string) => void;

  // Gamification & Study
  achievements: Achievement[];
  addXP: (amount: number) => void;
  logStudySession: (minutes: number) => void;
  triggerConfetti: () => void;
  resetToDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER: 'academia3d_user',
  AUTH: 'academia3d_auth',
  TASKS: 'academia3d_tasks',
  NOTES: 'academia3d_notes',
  COURSES: 'academia3d_courses',
  TIMETABLE: 'academia3d_timetable',
  GOALS: 'academia3d_goals',
  EXAMS: 'academia3d_exams',
  FLASHCARDS: 'academia3d_flashcards',
  ACHIEVEMENTS: 'academia3d_achievements',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from LocalStorage or Fallback to Initial Mock Data
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [activeTab, setActiveTabState] = useState<string>('dashboard');
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTES);
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COURSES);
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TIMETABLE);
    return saved ? JSON.parse(saved) : INITIAL_TIMETABLE;
  });

  const [dailyGoals, setDailyGoals] = useState<DailyGoal[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
    return saved ? JSON.parse(saved) : INITIAL_DAILY_GOALS;
  });

  const [exams, setExams] = useState<ExamAssignment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EXAMS);
    return saved ? JSON.parse(saved) : INITIAL_EXAMS;
  });

  const [flashcardDecks, setFlashcardDecks] = useState<FlashcardDeck[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FLASHCARDS);
    return saved ? JSON.parse(saved) : INITIAL_FLASHCARDS;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUTH, String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TIMETABLE, JSON.stringify(timetable));
  }, [timetable]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(dailyGoals));
  }, [dailyGoals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FLASHCARDS, JSON.stringify(flashcardDecks));
  }, [flashcardDecks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  }, [achievements]);

  const setActiveTab = (tab: string) => {
    sound.playClick(user.soundEnabled);
    setActiveTabState(tab);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#38bdf8', '#10b981', '#f59e0b'],
      });
    } catch {
      // Ignore
    }
  };

  const addXP = (amount: number) => {
    setUser((prev) => {
      const newXp = prev.xp + amount;
      const nextLevelThreshold = prev.level * 1000;
      let newLevel = prev.level;
      if (newXp >= nextLevelThreshold) {
        newLevel += 1;
        sound.playLevelUp(prev.soundEnabled);
        triggerConfetti();
      }
      return { ...prev, xp: newXp, level: newLevel };
    });
  };

  const logStudySession = (minutes: number) => {
    setUser((prev) => ({
      ...prev,
      totalStudyMinutes: prev.totalStudyMinutes + minutes,
    }));
    addXP(minutes * 2);
  };

  // Auth Handlers
  const login = (email: string) => {
    setUser((prev) => ({
      ...prev,
      email,
    }));
    setIsAuthenticated(true);
    sound.playComplete(user.soundEnabled);
    triggerConfetti();
    return true;
  };

  const signup = (data: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...data,
    }));
    setIsAuthenticated(true);
    sound.playLevelUp(true);
    triggerConfetti();
    return true;
  };

  const demoLogin = () => {
    setUser(INITIAL_USER);
    setIsAuthenticated(true);
    sound.playComplete(true);
    triggerConfetti();
  };

  const logout = () => {
    setIsAuthenticated(false);
    sound.stopAmbient();
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...data }));
    sound.playClick(user.soundEnabled);
  };

  // Task Handlers
  const addTask = (newTask: Omit<Task, 'id' | 'createdAt'>) => {
    const task: Task = {
      ...newTask,
      id: `tsk_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
    addXP(30);
    sound.playClick(user.soundEnabled);
  };

  const updateTask = (id: string, updated: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    sound.playClick(user.soundEnabled);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus: TaskStatus = t.status === 'completed' ? 'todo' : 'completed';
          if (nextStatus === 'completed') {
            sound.playComplete(user.soundEnabled);
            triggerConfetti();
            addXP(60);
          }
          return {
            ...t,
            status: nextStatus,
            completedAt: nextStatus === 'completed' ? new Date().toISOString() : undefined,
          };
        }
        return t;
      })
    );
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const newSubtasks = t.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          const allCompleted = newSubtasks.length > 0 && newSubtasks.every((st) => st.completed);
          if (allCompleted && t.status !== 'completed') {
            sound.playComplete(user.soundEnabled);
            addXP(40);
          }
          return {
            ...t,
            subtasks: newSubtasks,
            status: allCompleted ? 'completed' : t.status,
          };
        }
        return t;
      })
    );
  };

  // Notes Handlers
  const addNote = (newNote: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const note: Note = {
      ...newNote,
      id: `not_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [note, ...prev]);
    addXP(40);
    sound.playClick(user.soundEnabled);
  };

  const updateNote = (id: string, updated: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updated, updatedAt: new Date().toISOString() } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    sound.playClick(user.soundEnabled);
  };

  const togglePinNote = (id: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n)));
    sound.playClick(user.soundEnabled);
  };

  // Course Handlers
  const addCourse = (newCourse: Omit<Course, 'id'>) => {
    const course: Course = {
      ...newCourse,
      id: `crs_${Date.now()}`,
    };
    setCourses((prev) => [...prev, course]);
    sound.playClick(user.soundEnabled);
  };

  const updateCourse = (id: string, updated: Partial<Course>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updated } : c)));
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    sound.playClick(user.soundEnabled);
  };

  // Timetable Handlers
  const addTimetableSlot = (slot: Omit<TimetableSlot, 'id'>) => {
    const newSlot: TimetableSlot = {
      ...slot,
      id: `tt_${Date.now()}`,
    };
    setTimetable((prev) => [...prev, newSlot]);
    sound.playClick(user.soundEnabled);
  };

  const deleteTimetableSlot = (id: string) => {
    setTimetable((prev) => prev.filter((s) => s.id !== id));
    sound.playClick(user.soundEnabled);
  };

  // Daily Goal Handlers
  const toggleGoal = (id: string) => {
    setDailyGoals((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          const next = !g.isCompleted;
          if (next) {
            sound.playComplete(user.soundEnabled);
            addXP(g.xpReward || 50);
          }
          return {
            ...g,
            isCompleted: next,
            streakCount: next ? g.streakCount + 1 : Math.max(0, g.streakCount - 1),
          };
        }
        return g;
      })
    );
  };

  const addGoal = (goal: Omit<DailyGoal, 'id'>) => {
    setDailyGoals((prev) => [...prev, { ...goal, id: `gl_${Date.now()}` }]);
    sound.playClick(user.soundEnabled);
  };

  const deleteGoal = (id: string) => {
    setDailyGoals((prev) => prev.filter((g) => g.id !== id));
    sound.playClick(user.soundEnabled);
  };

  // Exam Handlers
  const addExam = (exam: Omit<ExamAssignment, 'id'>) => {
    setExams((prev) => [...prev, { ...exam, id: `ex_${Date.now()}` }]);
    sound.playClick(user.soundEnabled);
  };

  const updateExam = (id: string, updated: Partial<ExamAssignment>) => {
    setExams((prev) => prev.map((e) => (e.id === id ? { ...e, ...updated } : e)));
  };

  const deleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
    sound.playClick(user.soundEnabled);
  };

  // Flashcards
  const addFlashcardDeck = (deck: Omit<FlashcardDeck, 'id'>) => {
    setFlashcardDecks((prev) => [...prev, { ...deck, id: `deck_${Date.now()}` }]);
    sound.playClick(user.soundEnabled);
  };

  const addFlashcard = (deckId: string, front: string, back: string) => {
    const card = {
      id: `fc_${Date.now()}`,
      deckId,
      front,
      back,
      difficulty: 'medium' as const,
    };
    setFlashcardDecks((prev) =>
      prev.map((d) => (d.id === deckId ? { ...d, cards: [...d.cards, card] } : d))
    );
  };

  const resetToDemoData = () => {
    setUser(INITIAL_USER);
    setTasks(INITIAL_TASKS);
    setNotes(INITIAL_NOTES);
    setCourses(INITIAL_COURSES);
    setTimetable(INITIAL_TIMETABLE);
    setDailyGoals(INITIAL_DAILY_GOALS);
    setExams(INITIAL_EXAMS);
    setFlashcardDecks(INITIAL_FLASHCARDS);
    setAchievements(INITIAL_ACHIEVEMENTS);
    sound.playLevelUp(true);
    triggerConfetti();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        activeTab,
        setActiveTab,
        isProfileOpen,
        setIsProfileOpen,
        login,
        signup,
        logout,
        demoLogin,
        updateProfile,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        toggleSubtask,
        notes,
        addNote,
        updateNote,
        deleteNote,
        togglePinNote,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
        timetable,
        addTimetableSlot,
        deleteTimetableSlot,
        dailyGoals,
        toggleGoal,
        addGoal,
        deleteGoal,
        exams,
        addExam,
        updateExam,
        deleteExam,
        flashcardDecks,
        addFlashcardDeck,
        addFlashcard,
        achievements,
        addXP,
        logStudySession,
        triggerConfetti,
        resetToDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
