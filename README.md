# 🎓 Academia3D — Microservice Task Management & College Study Platform

<div align="center">

![Academia3D Banner](https://img.shields.io/badge/Academia3D-v2.5_College_Edition-6366f1?style=for-the-badge&logo=react&logoColor=white)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js_WebGL-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite_Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub Actions CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Pages_Active-success?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/Vicky2-code/Microservice-task-management-platform/actions)

<p align="center">
  <strong>An all-in-one, gamified academic productivity ecosystem featuring interactive 3D WebGL companions, intelligent task kanban boards, markdown lecture notes, weekly timetable schedules, exam deadline countdowns, GPA forecasters, and synthesized ambient focus soundscapes.</strong>
</p>

[🌐 Live Demo Deployment](https://vicky2-code.github.io/college-task-manager/) • [✨ Features](#-key-features) • [🚀 Quick Start](#-quick-start) • [📐 Architecture](#-system-architecture) • [📦 Deployment](#-deployment-guide)

</div>

---

## 🌟 Overview

**Academia3D** is engineered to eliminate college academic friction. University students juggle multiple coursework submissions, midterm exams, dynamic lecture schedules, complex GPA credit calculations, and fragmented note-taking. 

Academia3D unifies these workflows into a single modular, high-performance web platform powered by **interactive 3D graphics (Three.js)** and **procedural Web Audio synthesizers**.

---

## ✨ Key Features

### 🤖 1. Interactive 3D WebGL Companion Engine
* **3D StudyBot Mascot (`StudyBot3D.tsx`)**:
  * Procedural 3D robot that smoothly tracks mouse coordinates in real-time.
  * Levitation physics with anti-gravity energy rings and revolving knowledge books.
  * **Dynamic Privacy Visor Mode**: Detects password inputs and physically covers its eyes to protect student privacy.
  * Interactive click feedback: clicking the mascot triggers celebration spins and confetti particle bursts.
* **3D Cyber Study Room (`StudyRoom3D.tsx`)**:
  * Low-poly holographic workspace with glowing laptop, rotating knowledge crystal, and orbiting celestial particles.
* **3D Pulsating Focus Sphere (`FocusSphere3D.tsx`)**:
  * Real-time icosahedron energy core with orbiting electron satellites synchronized to the Pomodoro timer.

### 📋 2. Academic Task & Homework Engine
* **Dual View Layout**: Switch between **Kanban Board** (`To Do`, `In Progress`, `Completed`) and **List View**.
* **Smart Priority Levels**: `Urgent (< 24h)`, `High`, `Medium`, and `Low`.
* **Course Tagging**: Color-coded badges tied directly to registered university courses.
* **Milestone Checklist**: Interactive subtasks with completion percentage bars.
* **Deadlines**: Dynamic humanized countdowns (*Due in 18h*, *Due Tomorrow*, *Overdue*).

### 📝 3. Class Notes Studio & Audio Transcriber
* **Rich Markdown Editor**: Headings, bullet lists, code syntax blocks, and $\LaTeX$ mathematical formulas.
* **Simulated Voice Memo Recorder**: Record lecture audio memos with a live second counter and automated summary note generation.
* **Course Filtering & Quick Search**: Organize lecture notes by subject with pinned favorite notes.
* **File Export**: Download lecture notes directly as `.md` or formatted `.txt` files.

### 📅 4. Weekly Class Timetable & Schedule
* **5-Day & 7-Day Matrix Views**: Visual schedule blocks color-coded per subject.
* **Live Class Detector**: Automated real-time badge indicating current ongoing classes based on the current day and hour.
* **1-Click Classroom Links**: Direct launch buttons for Zoom, Google Meet, and lecture hall room numbers.

### 🏆 5. Daily Goals & Gamified Scholar XP Hub
* **Habit Tracker**: Daily streak counters (🔥) with circular completion percentage rings.
* **Rank & XP Progression**: Gain XP by completing tasks, taking notes, and finishing study sprints (Level 1 Novice to Level 10 Grandmaster Scholar).
* **Trophy Room**: Unlock academic achievement badges (*Study Titan*, *Streak Master*, *Note Scholar*, *Task Crusher*).

### ⏳ 6. Exam & Project Deadline Countdowns
* **Live Ticking Clocks**: Second-by-second countdown timers for Midterms, Finals, Project Submissions, and Quizzes.
* **Syllabus Readiness Slider**: Interactive slider (0% to 100%) to track preparation progress.
* **Grade Weighting**: Calculates impact percentage on final semester grade.

### 🧮 7. GPA & Target Grade Forecaster
* **Standard 4.0 Scale Engine**: Computes Semester GPA and Cumulative CGPA with credit weighting.
* **Honors Classifications**: *Summa Cum Laude* ($\ge 3.9$), *Magna Cum Laude* ($\ge 3.7$), and *Dean's Honor List* ($\ge 3.5$).
* **"What-If" Target Simulator**: Calculates exactly what grades are required in remaining courses to achieve a target CGPA.

### 🎧 8. Pomodoro Focus Zone & Ambient Sound Synthesizer
* **Custom Intervals**: 25/5 Classic Pomodoro, 50/10 Deep Study, and Custom minute intervals.
* **Web Audio API Procedural Synthesizers**:
  * 🌧️ Cozy Rainstorm (Brown Noise Filter)
  * 🎧 Lo-Fi Chords Drone (Binaural Triangle Oscillators)
  * ☕ Campus Coffee Shop (Bandpass Filter Murmur)
  * 📻 Focus Pink Noise
* **Distraction Parking Lot**: Quick scratchpad to dump intrusive thoughts and preserve focus flow.

### 🗂️ 9. 3D Flip Flashcard Revision Decks
* **Spaced Repetition Cards**: Interactive 3D flip card animation with front question and back solution.
* **Active Recall Confidence Tracking**: Rate questions as *Easy*, *Medium*, or *Hard* to earn XP rewards.

### 💾 10. Offline-First LocalStorage & Data Backup
* 100% offline functionality — all tasks, notes, schedule slots, and statistics persist in `localStorage`.
* One-click JSON data export and import for full backups and cross-device transfers.

---

## 📐 System Architecture

```mermaid
graph TD
    A[Academia3D App Root] --> B[AppProvider & LocalStorage State]
    
    B --> C[Auth Module]
    C --> C1[Interactive 3D StudyBot Canvas]
    C --> C2[Login / Signup Form]
    C --> C3[1-Click Demo Student Access]
    
    B --> D[Main Workspace Hub]
    D --> E[Navigation & Audio Bar]
    E --> E1[Live Class Indicator]
    E --> E2[Procedural Web Audio Synth]
    E --> E3[XP & Level Badge]
    
    D --> F[Academic Modules]
    F --> F1[Dashboard & 3D Cyber Room]
    F --> F2[Kanban Tasks Engine]
    F --> F3[Markdown Notes Studio]
    F --> F4[Weekly Timetable]
    F --> F5[Daily Goals & XP Hub]
    F --> F6[Exam Deadline Countdowns]
    F --> F7[GPA Forecaster]
    F --> F8[3D Pomodoro Focus Zone]
    F --> F9[Flashcard Revision Decks]
    
    B --> G[Profile & Backup Manager]
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18 (TypeScript), Vite 8 |
| **3D Graphics & WebGL** | Three.js (Procedural geometries, custom shaders, raycasting) |
| **Styling & UI Design** | Tailwind CSS v4, Glassmorphism, Custom Keyframe Animations |
| **Icons & Visuals** | Lucide React, Canvas Confetti |
| **Audio Engine** | Web Audio API (Procedural sound synthesizer & noise generators) |
| **State & Persistence** | React Context API, Offline `localStorage` Sync |
| **CI/CD & Deployment** | GitHub Actions, GitHub Pages, Vercel / Netlify |

---

## 🚀 Quick Start

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18 or higher)
* `npm` or `yarn` or `pnpm`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Vicky2-code/Microservice-task-management-platform.git

# 2. Navigate into the project folder
cd Microservice-task-management-platform

# 3. Install dependencies
npm install

# 4. Start the local development server
npm run dev
```

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 📦 Build & Production

To create an optimized production build:

```bash
npm run build
```

To preview the production bundle locally:

```bash
npm run preview
```

---

## 🌐 Deployment Guide

### Deploying to GitHub Pages (Automated CI/CD)

This repository includes a pre-configured GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Push this repository to GitHub:
   ```bash
   git push origin main
   ```
2. In your GitHub repository:
   * Go to **Settings** $\rightarrow$ **Pages** (in the left sidebar).
   * Under **Build and deployment $\rightarrow$ Source**, select **GitHub Actions**.
3. GitHub Actions will automatically compile, optimize, and deploy your live site to:
   $$\text{https://<your-username>.github.io/<repo-name>/}$$

### Deploying to Vercel or Netlify

1. Sign in to **[Vercel](https://vercel.com)** or **[Netlify](https://netlify.com)**.
2. Click **Add New Project** $\rightarrow$ **Import Git Repository**.
3. Select this repository.
4. Leave build settings as default (`npm run build`, output: `dist`).
5. Click **Deploy**.

---

## 📁 Project Directory Structure

```
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions Automated CI/CD Workflow
├── public/
│   ├── favicon.svg             # App Favicon
│   └── icons.svg
├── src/
│   ├── assets/                 # SVGs and Images
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── FocusSphere3D.tsx   # 3D Icosahedron Pulsating Core
│   │   │   ├── StudyBot3D.tsx      # 3D StudyBot Mascot (Mouse Tracking + Visor)
│   │   │   └── StudyRoom3D.tsx     # 3D Cyber Study Room & Floating Desk
│   │   ├── auth/
│   │   │   └── AuthPage.tsx        # Login & Signup with 3D Bot
│   │   ├── dashboard/
│   │   │   └── DashboardOverview.tsx # Central Command Center
│   │   ├── exams/
│   │   │   └── ExamTracker.tsx     # Live Countdown Tickers & Syllabus Progress
│   │   ├── flashcards/
│   │   │   └── FlashcardDeck.tsx   # 3D Flip Revision Cards
│   │   ├── focus/
│   │   │   └── FocusZone.tsx       # Pomodoro Timer & Audio Synthesizer
│   │   ├── goals/
│   │   │   └── DailyGoals.tsx      # Habits, Streak Tracker & Scholar XP
│   │   ├── gpa/
│   │   │   └── GpaCalculator.tsx   # Semester/CGPA & Target Forecaster
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Live Class Pill & Ambient Audio Selector
│   │   │   └── Sidebar.tsx         # Quick Action Launcher & Navigation
│   │   ├── notes/
│   │   │   └── NotesStudio.tsx     # Markdown Editor & Voice Transcriber
│   │   ├── profile/
│   │   │   └── ProfileModal.tsx    # User Config & JSON Data Backup
│   │   ├── schedule/
│   │   │   └── Timetable.tsx       # Weekly Schedule Matrix
│   │   └── tasks/
│   │       └── TaskManager.tsx     # Kanban & List Task Engine
│   ├── context/
│   │   └── AppContext.tsx          # Central State & LocalStorage Persistence
│   ├── data/
│   │   └── mockData.ts             # College Template Dataset
│   ├── types/
│   │   └── index.ts                # TypeScript Interfaces & Models
│   ├── utils/
│   │   └── audio.ts                # Web Audio API Sound Generator
│   ├── App.tsx                     # Master Layout Switcher
│   ├── index.css                   # Tailwind CSS v4 & Glassmorphism Styles
│   └── main.tsx                    # React Entrypoint
├── index.html                      # HTML5 Canvas Wrapper & Google Fonts
├── package.json                    # Project Dependencies & Scripts
├── tsconfig.json                   # TypeScript Compiler Configuration
└── vite.config.ts                  # Vite + Tailwind Config
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with ❤️ for university students worldwide. Star ⭐ this repository if you find it helpful!</sub>
</div>
