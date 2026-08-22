import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthPage } from './components/auth/AuthPage';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { TaskManager } from './components/tasks/TaskManager';
import { NotesStudio } from './components/notes/NotesStudio';
import { Timetable } from './components/schedule/Timetable';
import { DailyGoals } from './components/goals/DailyGoals';
import { ExamTracker } from './components/exams/ExamTracker';
import { GpaCalculator } from './components/gpa/GpaCalculator';
import { FocusZone } from './components/focus/FocusZone';
import { FlashcardDeck } from './components/flashcards/FlashcardDeck';
import { ProfileModal } from './components/profile/ProfileModal';

const MainLayout: React.FC = () => {
  const { isAuthenticated, activeTab, setActiveTab } = useApp();
  const [openNewTaskModal, setOpenNewTaskModal] = useState(false);

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const handleOpenNewTask = () => {
    setActiveTab('tasks');
    setOpenNewTaskModal(true);
  };

  const handleOpenNewNote = () => {
    setActiveTab('notes');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Workspace Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row p-4 sm:p-6 gap-6 items-start">
        {/* Left Sidebar */}
        <Sidebar onOpenNewTask={handleOpenNewTask} />

        {/* Content Area */}
        <main className="flex-1 w-full min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              onOpenNewTask={handleOpenNewTask}
              onOpenNewNote={handleOpenNewNote}
            />
          )}
          {activeTab === 'tasks' && (
            <TaskManager
              initialOpenNewModal={openNewTaskModal}
              onCloseNewModal={() => setOpenNewTaskModal(false)}
            />
          )}
          {activeTab === 'notes' && <NotesStudio />}
          {activeTab === 'schedule' && <Timetable />}
          {activeTab === 'goals' && <DailyGoals />}
          {activeTab === 'exams' && <ExamTracker />}
          {activeTab === 'gpa' && <GpaCalculator />}
          {activeTab === 'focus' && <FocusZone />}
          {activeTab === 'flashcards' && <FlashcardDeck />}
        </main>
      </div>

      {/* Profile and Settings Modal */}
      <ProfileModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
