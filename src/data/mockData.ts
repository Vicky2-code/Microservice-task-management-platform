import { Course, Task, Note, TimetableSlot, DailyGoal, ExamAssignment, FlashcardDeck, UserProfile, Achievement } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_001',
  name: 'Alex Rivera',
  email: 'alex.rivera@university.edu',
  avatar: '👨‍🎓',
  university: 'Stanford Institute of Technology',
  major: 'Computer Science & AI',
  semester: 'Fall 2026 (Semester 5)',
  studentId: 'CS-2024-892',
  level: 4,
  xp: 3450,
  streakDays: 12,
  totalStudyMinutes: 1420,
  soundEnabled: true,
  ambientSound: 'none',
  theme: 'dark',
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs_1',
    code: 'CS 301',
    name: 'Data Structures & Algorithms',
    professor: 'Dr. Evelyn Vance',
    color: '#6366f1', // Indigo
    credits: 4,
    grade: 'A',
    targetGrade: 'A',
    room: 'Turing Hall 304',
  },
  {
    id: 'crs_2',
    code: 'CS 340',
    name: 'Operating Systems & Concurrency',
    professor: 'Prof. Marcus Chen',
    color: '#06b6d4', // Cyan
    credits: 4,
    grade: 'A-',
    targetGrade: 'A',
    room: 'Gates Building B12',
  },
  {
    id: 'crs_3',
    code: 'MATH 220',
    name: 'Linear Algebra & Optimization',
    professor: 'Dr. Sarah Jenkins',
    color: '#ec4899', // Pink
    credits: 3,
    grade: 'B+',
    targetGrade: 'A-',
    room: 'Euler Science Center 102',
  },
  {
    id: 'crs_4',
    code: 'PHYS 140',
    name: 'Quantum Computing Fundamentals',
    professor: 'Dr. Robert Thorne',
    color: '#a855f7', // Purple
    credits: 3,
    grade: 'A',
    targetGrade: 'A',
    room: 'Feynman Physics Lab 201',
  },
  {
    id: 'crs_5',
    code: 'ENG 210',
    name: 'Technical Writing & Ethics',
    professor: 'Prof. Linda O\'Connor',
    color: '#10b981', // Emerald
    credits: 2,
    grade: 'A',
    targetGrade: 'A',
    room: 'Humanities Hall 405',
  },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'tsk_1',
    title: 'Implement Red-Black Tree Balancing Algorithm',
    description: 'Complete left and right rotation methods with unit test coverage on GitHub Classroom.',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    courseColor: '#6366f1',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 20).toISOString(), // ~20 hrs from now
    priority: 'urgent',
    status: 'in_progress',
    estimatedMinutes: 90,
    subtasks: [
      { id: 'sub_1', title: 'Implement left_rotate() helper', completed: true },
      { id: 'sub_2', title: 'Implement recoloring & case checks', completed: true },
      { id: 'sub_3', title: 'Run automated edge-case test suite', completed: false },
    ],
    tags: ['Coding', 'Algorithms', 'Trees'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: 'tsk_2',
    title: 'Read OS Chapter 7: Semaphores & Deadlock Prevention',
    description: 'Take detailed class notes on Banker\'s algorithm and resource allocation graphs.',
    courseId: 'crs_2',
    courseCode: 'CS 340',
    courseColor: '#06b6d4',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(),
    priority: 'high',
    status: 'todo',
    estimatedMinutes: 60,
    subtasks: [
      { id: 'sub_4', title: 'Highlight mutual exclusion conditions', completed: false },
      { id: 'sub_5', title: 'Draw 3 example resource graphs', completed: false },
    ],
    tags: ['Reading', 'Theory'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 'tsk_3',
    title: 'Solve Linear Algebra Problem Set 4 (Eigenvalues & SVD)',
    description: 'Submit PDF scans with hand calculations and Python NumPy verification.',
    courseId: 'crs_3',
    courseCode: 'MATH 220',
    courseColor: '#ec4899',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 72).toISOString(),
    priority: 'high',
    status: 'todo',
    estimatedMinutes: 120,
    subtasks: [
      { id: 'sub_6', title: 'Questions 1-4: Characteristic polynomials', completed: false },
      { id: 'sub_7', title: 'Questions 5-8: Orthogonal diagonalization', completed: false },
      { id: 'sub_8', title: 'Format solutions in LaTeX', completed: false },
    ],
    tags: ['Math', 'Homework'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: 'tsk_4',
    title: 'Submit Ethics in Autonomous Systems Rough Draft',
    description: '800-word essay discussing algorithmic bias and safety critical AI standards.',
    courseId: 'crs_5',
    courseCode: 'ENG 210',
    courseColor: '#10b981',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 120).toISOString(),
    priority: 'medium',
    status: 'todo',
    estimatedMinutes: 75,
    subtasks: [
      { id: 'sub_9', title: 'Collect 3 peer-reviewed citations', completed: true },
      { id: 'sub_10', title: 'Write outline and thesis statement', completed: true },
      { id: 'sub_11', title: 'Draft intro and counterarguments', completed: false },
    ],
    tags: ['Essay', 'Writing'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: 'tsk_5',
    title: 'Prepare Lab Notebook for Quantum Superposition Experiment',
    description: 'Review qubit circuit simulations on IBM Qiskit platform.',
    courseId: 'crs_4',
    courseCode: 'PHYS 140',
    courseColor: '#a855f7',
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    priority: 'medium',
    status: 'completed',
    estimatedMinutes: 45,
    subtasks: [
      { id: 'sub_12', title: 'Export Bloch sphere visualizations', completed: true },
      { id: 'sub_13', title: 'Verify Hadamard gate matrix', completed: true },
    ],
    tags: ['Physics', 'Lab'],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  },
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'not_1',
    title: 'Lecture 14: Dynamic Programming & Memoization Patterns',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    tags: ['Algorithms', 'DP', 'Optimization'],
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    summary: 'Core principles of Optimal Substructure & Overlapping Subproblems with Top-Down vs Bottom-Up state transitions.',
    content: `# Lecture 14: Dynamic Programming Patterns

## 1. When to Use Dynamic Programming
- **Optimal Substructure**: An optimal solution to the problem contains within it optimal solutions to subproblems.
- **Overlapping Subproblems**: A recursive algorithm visits the same subproblems repeatedly.

\`\`\`python
# Example: 0/1 Knapsack Bottom-Up Table
def knapsack(weights, values, capacity):
    n = len(weights)
    dp = [[0 for _ in range(capacity + 1)] for _ in range(n + 1)]
    
    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weights[i-1] <= w:
                dp[i][w] = max(values[i-1] + dp[i-1][w-weights[i-1]], dp[i-1][w])
            else:
                dp[i][w] = dp[i-1][w]
                
    return dp[n][capacity]
\`\`\`

## 2. Key Formula
- State Transition: $DP[i][w] = \\max(val[i] + DP[i-1][w-wt[i]], DP[i-1][w])$
- Time Complexity: $O(N \\times W)$
- Space Complexity: $O(N \\times W) \\rightarrow$ Can optimize to $O(W)$ using rolling array!

## 3. Exam Tips from Dr. Vance
- Always draw the recurrence tree first.
- Remember base cases: $DP[0][*] = 0$ and $DP[*][0] = 0$.
`,
  },
  {
    id: 'not_2',
    title: 'Operating Systems: Virtual Memory & Page Replacement',
    courseId: 'crs_2',
    courseCode: 'CS 340',
    tags: ['OS', 'Memory', 'Paging'],
    isPinned: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    summary: 'TLB miss handling, Page Fault interrupt sequences, LRU vs Clock Algorithm.',
    content: `# Virtual Memory & Page Replacement

## Paging Hardware Architecture
- **Virtual Address**: [ Page Number (VPN) | Offset (VPO) ]
- **TLB (Translation Lookaside Buffer)**: High-speed hardware cache.
- Page Fault: Triggered by OS Trap when the valid bit in the Page Table Entry is 0.

### Page Replacement Algorithms Comparison
1. **FIFO**: Suffers from Belady's Anomaly (more frames $\\neq$ fewer page faults).
2. **LRU (Least Recently Used)**: Optimal approximation, implemented via stack or counter.
3. **Clock (Second Chance)**: Circular list with referenced bit. Low overhead.
`,
  },
  {
    id: 'not_3',
    title: 'Linear Algebra: Singular Value Decomposition (SVD) & PCA',
    courseId: 'crs_3',
    courseCode: 'MATH 220',
    tags: ['Math', 'LinearAlgebra', 'DataScience'],
    isPinned: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
    summary: 'Decomposition theorem $A = U \\Sigma V^T$ and geometric interpretation in dimension reduction.',
    content: `# Singular Value Decomposition (SVD)

## Core Theorem
Every real matrix $A \\in \\mathbb{R}^{m \\times n}$ can be factored as:
$$A = U \\Sigma V^T$$

Where:
- $U \\in \\mathbb{R}^{m \\times m}$: Orthogonal matrix (left singular vectors, eigenvectors of $A A^T$)
- $\\Sigma \\in \\mathbb{R}^{m \\times n}$: Diagonal matrix of non-negative singular values $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$
- $V \\in \\mathbb{R}^{n \\times n}$: Orthogonal matrix (right singular vectors, eigenvectors of $A^T A$)

## Applications in CS:
1. Low-rank image compression (keep top $k$ singular values).
2. Latent Semantic Analysis (NLP).
3. Recommendation systems (Netflix prize matrix factorization).
`,
  },
];

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  // Monday (1)
  {
    id: 'tt_1',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    courseName: 'Data Structures & Algorithms',
    color: '#6366f1',
    dayOfWeek: 1,
    startTime: '09:00',
    endTime: '10:30',
    room: 'Turing Hall 304',
    professor: 'Dr. Evelyn Vance',
    locationType: 'in_person',
  },
  {
    id: 'tt_2',
    courseId: 'crs_3',
    courseCode: 'MATH 220',
    courseName: 'Linear Algebra & Optimization',
    color: '#ec4899',
    dayOfWeek: 1,
    startTime: '11:00',
    endTime: '12:30',
    room: 'Euler Science Center 102',
    professor: 'Dr. Sarah Jenkins',
    locationType: 'in_person',
  },
  {
    id: 'tt_3',
    courseId: 'crs_5',
    courseCode: 'ENG 210',
    courseName: 'Technical Writing & Ethics',
    color: '#10b981',
    dayOfWeek: 1,
    startTime: '14:00',
    endTime: '15:30',
    room: 'Humanities Hall 405',
    professor: 'Prof. Linda O\'Connor',
    locationType: 'in_person',
  },
  // Tuesday (2)
  {
    id: 'tt_4',
    courseId: 'crs_2',
    courseCode: 'CS 340',
    courseName: 'Operating Systems & Concurrency',
    color: '#06b6d4',
    dayOfWeek: 2,
    startTime: '10:00',
    endTime: '11:30',
    room: 'Gates Building B12',
    professor: 'Prof. Marcus Chen',
    locationType: 'in_person',
  },
  {
    id: 'tt_5',
    courseId: 'crs_4',
    courseCode: 'PHYS 140',
    courseName: 'Quantum Computing Fundamentals',
    color: '#a855f7',
    dayOfWeek: 2,
    startTime: '13:00',
    endTime: '14:30',
    room: 'Feynman Physics Lab 201',
    professor: 'Dr. Robert Thorne',
    locationType: 'hybrid',
    onlineLink: 'https://meet.google.com/qcs-phys-140',
  },
  // Wednesday (3)
  {
    id: 'tt_6',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    courseName: 'Data Structures (Lab & Practice)',
    color: '#6366f1',
    dayOfWeek: 3,
    startTime: '09:00',
    endTime: '11:00',
    room: 'Turing Lab 108',
    professor: 'Dr. Evelyn Vance',
    locationType: 'in_person',
  },
  {
    id: 'tt_7',
    courseId: 'crs_3',
    courseCode: 'MATH 220',
    courseName: 'Linear Algebra & Optimization',
    color: '#ec4899',
    dayOfWeek: 3,
    startTime: '11:30',
    endTime: '13:00',
    room: 'Euler Science Center 102',
    professor: 'Dr. Sarah Jenkins',
    locationType: 'in_person',
  },
  // Thursday (4)
  {
    id: 'tt_8',
    courseId: 'crs_2',
    courseCode: 'CS 340',
    courseName: 'Operating Systems (Kernel Lab)',
    color: '#06b6d4',
    dayOfWeek: 4,
    startTime: '10:00',
    endTime: '12:00',
    room: 'Gates Systems Lab 3',
    professor: 'Prof. Marcus Chen',
    locationType: 'in_person',
  },
  {
    id: 'tt_9',
    courseId: 'crs_4',
    courseCode: 'PHYS 140',
    courseName: 'Quantum Computing Fundamentals',
    color: '#a855f7',
    dayOfWeek: 4,
    startTime: '13:00',
    endTime: '14:30',
    room: 'Feynman Physics Lab 201',
    professor: 'Dr. Robert Thorne',
    locationType: 'in_person',
  },
  // Friday (5)
  {
    id: 'tt_10',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    courseName: 'Algorithms Problem Solving Seminar',
    color: '#6366f1',
    dayOfWeek: 5,
    startTime: '09:00',
    endTime: '10:30',
    room: 'Turing Hall 304',
    professor: 'Dr. Evelyn Vance',
    locationType: 'in_person',
  },
  {
    id: 'tt_11',
    courseId: 'crs_5',
    courseCode: 'ENG 210',
    courseName: 'Technical Writing Workshop',
    color: '#10b981',
    dayOfWeek: 5,
    startTime: '11:00',
    endTime: '12:30',
    room: 'Humanities Hall 405',
    professor: 'Prof. Linda O\'Connor',
    locationType: 'online',
    onlineLink: 'https://zoom.us/j/9823412093',
  },
];

export const INITIAL_DAILY_GOALS: DailyGoal[] = [
  {
    id: 'gl_1',
    title: 'Complete 90 mins of deep focused study',
    category: 'study',
    targetMinutes: 90,
    currentMinutes: 65,
    isCompleted: false,
    streakCount: 7,
    xpReward: 150,
  },
  {
    id: 'gl_2',
    title: 'Solve 2 LeetCode / Algorithm practice problems',
    category: 'assignment',
    isCompleted: true,
    streakCount: 5,
    xpReward: 100,
  },
  {
    id: 'gl_3',
    title: 'Review today\'s class notes before 9 PM',
    category: 'college',
    isCompleted: false,
    streakCount: 12,
    xpReward: 80,
  },
  {
    id: 'gl_4',
    title: 'Stay hydrated & take 5-min eye break per hour',
    category: 'health',
    isCompleted: true,
    streakCount: 15,
    xpReward: 50,
  },
];

export const INITIAL_EXAMS: ExamAssignment[] = [
  {
    id: 'ex_1',
    title: 'CS 301 Midterm Examination (Graph & Tree Algorithms)',
    courseId: 'crs_1',
    courseCode: 'CS 301',
    type: 'midterm',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 60 * 60 * 10).toISOString(), // in 5 days
    weightPercent: 30,
    locationOrPlatform: 'Turing Hall Auditorium (In-person)',
    syllabusProgress: 75,
    notes: 'Closed book. 1 double-sided handwritten cheat sheet permitted.',
  },
  {
    id: 'ex_2',
    title: 'CS 340 Kernel Thread Synchronization Project',
    courseId: 'crs_2',
    courseCode: 'CS 340',
    type: 'project',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 9).toISOString(),
    weightPercent: 25,
    locationOrPlatform: 'GitHub Classroom Submission',
    syllabusProgress: 40,
    notes: 'Implement reader-writer locks and condition variables in C.',
  },
  {
    id: 'ex_3',
    title: 'MATH 220 Comprehensive Midterm Exam',
    courseId: 'crs_3',
    courseCode: 'MATH 220',
    type: 'midterm',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    weightPercent: 35,
    locationOrPlatform: 'Euler Science Center 102',
    syllabusProgress: 60,
    notes: 'Covers Chapters 1 through 6: Vector spaces, transformations, SVD.',
  },
];

export const INITIAL_FLASHCARDS: FlashcardDeck[] = [
  {
    id: 'deck_1',
    courseId: 'crs_1',
    title: 'CS 301: Graph Algorithms & Complexities',
    description: 'Dijkstra, Bellman-Ford, Floyd-Warshall, Prim, Kruskal, and Topological Sort',
    cards: [
      {
        id: 'fc_1',
        deckId: 'deck_1',
        front: 'What is the time complexity of Dijkstra\'s algorithm using a binary min-heap?',
        back: 'O((V + E) \\log V), where V is vertices and E is edges.',
        difficulty: 'medium',
      },
      {
        id: 'fc_2',
        deckId: 'deck_1',
        front: 'When does Dijkstra fail and which algorithm should be used instead?',
        back: 'Dijkstra fails on graphs with negative edge weights. Use the Bellman-Ford algorithm (O(V \\cdot E)) instead.',
        difficulty: 'easy',
      },
      {
        id: 'fc_3',
        deckId: 'deck_1',
        front: 'What is the Master Theorem formula for T(n) = a T(n/b) + f(n)?',
        back: 'Compare f(n) with n^{\\log_b a}:\n1. If f(n) = O(n^{\\log_b a - \\epsilon}) => T(n) = \\Theta(n^{\\log_b a})\n2. If f(n) = \\Theta(n^{\\log_b a}) => T(n) = \\Theta(n^{\\log_b a} \\log n)\n3. If f(n) = \\Omega(n^{\\log_b a + \\epsilon}) => T(n) = \\Theta(f(n))',
        difficulty: 'hard',
      },
    ],
  },
  {
    id: 'deck_2',
    courseId: 'crs_2',
    title: 'CS 340: OS Deadlocks & Concurrency',
    description: 'Four Coffman conditions, Semaphore mechanics, and Memory barriers',
    cards: [
      {
        id: 'fc_4',
        deckId: 'deck_2',
        front: 'Name the 4 Coffman conditions required for a deadlock to occur.',
        back: '1. Mutual Exclusion\n2. Hold and Wait\n3. No Preemption\n4. Circular Wait',
        difficulty: 'easy',
      },
      {
        id: 'fc_5',
        deckId: 'deck_2',
        front: 'What is the difference between a mutex and a binary semaphore?',
        back: 'A mutex has ownership (only the locking thread can unlock it). A semaphore is a signaling mechanism (any thread can signal/post).',
        difficulty: 'medium',
      },
    ],
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_1',
    title: 'Study Titan',
    description: 'Log over 20 hours of focused study sessions.',
    icon: '⚡',
    unlocked: true,
    progress: 23,
    maxProgress: 20,
    xpReward: 500,
  },
  {
    id: 'ach_2',
    title: 'Streak Master',
    description: 'Maintain a 10-day daily goal completion streak.',
    icon: '🔥',
    unlocked: true,
    progress: 12,
    maxProgress: 10,
    xpReward: 300,
  },
  {
    id: 'ach_3',
    title: 'Note Scholar',
    description: 'Create and organize 5 detailed lecture notes.',
    icon: '📚',
    unlocked: false,
    progress: 3,
    maxProgress: 5,
    xpReward: 250,
  },
  {
    id: 'ach_4',
    title: 'Task Crusher',
    description: 'Complete 25 academic tasks and assignments.',
    icon: '🎯',
    unlocked: false,
    progress: 18,
    maxProgress: 25,
    xpReward: 400,
  },
];
