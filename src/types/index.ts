export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  courseId: string;
  courseCode: string;
  courseColor: string;
  dueDate: string; // ISO date string
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  subtasks: Subtask[];
  tags: string[];
  createdAt: string;
  completedAt?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  courseId: string;
  courseCode: string;
  tags: string[];
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  summary?: string;
  audioRecordingUrl?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  professor: string;
  color: string;
  credits: number;
  grade?: string; // 'A', 'B+', etc.
  targetGrade?: string;
  room?: string;
}

export interface TimetableSlot {
  id: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  color: string;
  dayOfWeek: number; // 1 = Monday, ..., 7 = Sunday
  startTime: string; // "09:00"
  endTime: string; // "10:30"
  room: string;
  professor: string;
  locationType: 'in_person' | 'online' | 'hybrid';
  onlineLink?: string;
}

export interface DailyGoal {
  id: string;
  title: string;
  category: 'study' | 'assignment' | 'health' | 'college';
  targetMinutes?: number;
  currentMinutes?: number;
  isCompleted: boolean;
  streakCount: number;
  xpReward: number;
}

export interface ExamAssignment {
  id: string;
  title: string;
  courseId: string;
  courseCode: string;
  type: 'exam' | 'midterm' | 'final' | 'assignment' | 'project' | 'quiz';
  dueDate: string; // ISO date string with time
  weightPercent: number;
  locationOrPlatform: string;
  syllabusProgress: number; // 0 to 100
  notes?: string;
}

export interface Flashcard {
  id: string;
  deckId: string;
  front: string;
  back: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  lastReviewed?: string;
}

export interface FlashcardDeck {
  id: string;
  courseId: string;
  title: string;
  description: string;
  cards: Flashcard[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  university: string;
  major: string;
  semester: string;
  studentId: string;
  level: number;
  xp: number;
  streakDays: number;
  totalStudyMinutes: number;
  soundEnabled: boolean;
  ambientSound: 'none' | 'rain' | 'lofi' | 'cafe' | 'white_noise';
  theme: 'dark' | 'neon' | 'cyber';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  xpReward: number;
}
