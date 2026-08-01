// ============================================================
// MOCK DATA — Central data store for all views
// ============================================================

// ---- MENTEE DATA ----

export const menteeProfile = {
  id: 'STU001',
  name: 'S Anand',
  program: '1MCA A', department: 'Computer Science', institution: 'Tech University - North Campus',
  rollNo: '23MCA0142',
  email: 'anand.s@techuniversity.in',
  phone: '+91 98765 43210',
  semester: 'TRIMESTER - I',
  mentor: 'Dr. Priya Sharma',
  mentorId: 'FAC001',
  cgpa: 8.7,
  dob: '2001-04-15',
  bloodGroup: 'O+',
  address: 'Bangalore, Karnataka',
  // Preferences (editable)
  careerGoals: 'Full Stack Developer at a Product-based Company',
  interests: ['Web Development', 'Machine Learning', 'Open Source'],
  hobbies: ['Chess', 'Photography', 'Trekking'],
  skills: ['React', 'Node.js', 'Python', 'SQL'],
  weakSubjects: ['Database Management', 'Computer Networks'],
  linkedin: 'https://linkedin.com/in/anand-s',
  github: 'https://github.com/anand-s',
  // Attendance
  overallAttendance: { percent: 97.4, attended: 262, total: 269 },
  attendance: [
    { subject: 'Advanced Database Technologies', code: 'MCA411-1', type: 'Theory', attended: 56, total: 58, percent: 96.55 },
    { subject: 'Computer Organization And Design', code: 'MCA401-1', type: 'Theory', attended: 35, total: 36, percent: 97.22 },
    { subject: 'Full Stack Development', code: 'MCA413-1', type: 'Theory', attended: 59, total: 61, percent: 96.72 },
    { subject: 'Holistic Education Development', code: 'HED-NEP182-1', type: 'Theory', attended: 8, total: 8, percent: 100 },
  ],
  grades: [
    { subject: 'Advanced Database Technologies', code: 'MCA411-1', marks: 87, total: 100, grade: 'A' },
    { subject: 'Computer Organization & Design', code: 'MCA401-1', marks: 91, total: 100, grade: 'A+' },
    { subject: 'Full Stack Development', code: 'MCA413-1', marks: 94, total: 100, grade: 'A+' },
    { subject: 'Holistic Education Development', code: 'HED-NEP182-1', marks: 100, total: 100, grade: 'O' },
  ],
};

// Attendance timeline — weekly data for area chart
export const attendanceTimeline = [
  { week: 'W1 Jun', present: 5, total: 5, percent: 100 },
  { week: 'W2 Jun', present: 4, total: 5, percent: 80 },
  { week: 'W3 Jun', present: 5, total: 5, percent: 100 },
  { week: 'W4 Jun', present: 5, total: 6, percent: 83 },
  { week: 'W1 Jul', present: 6, total: 6, percent: 100 },
  { week: 'W2 Jul', present: 5, total: 6, percent: 83 },
  { week: 'W3 Jul', present: 6, total: 6, percent: 100 },
  { week: 'W4 Jul', present: 6, total: 6, percent: 100 },
];

// Leave hours — Medical (Blue forms) and Extra-Curricular (Yellow forms)
export const leaveHours = {
  medical: { approved: 6, pending: 2, total: 8, color: 'blue' },
  extraCurricular: { approved: 4, pending: 1, total: 8, color: 'yellow' },
};

// Unread messages count (per mentor)
export const unreadMessages = 2;

// Mentee Tasks — status: pending | upcoming | completed
export const menteeTasks = [
  {
    id: 'T001',
    title: 'Complete DBMS Assignment — SQL Window Functions',
    subject: 'Advanced Database Technologies',
    dueDate: '2026-08-05',
    assignedDate: '2026-07-28',
    status: 'pending',
    priority: 'high',
    source: 'mentor',
    assignedBy: 'Dr. Priya Sharma',
    description: 'Complete the 15-question SQL window functions practice set covering LAG, LEAD, RANK and DENSE_RANK.',
  },
  {
    id: 'T002',
    title: 'Prepare for Mock Interview',
    subject: 'Career Development',
    dueDate: '2026-08-10',
    assignedDate: '2026-07-29',
    status: 'upcoming',
    priority: 'medium',
    source: 'ai',
    assignedBy: 'AI Suggestion',
    description: 'Prepare answers for common HR questions and 3 technical problems on arrays and strings.',
  },
  {
    id: 'T003',
    title: 'Submit Trimester Project Proposal',
    subject: 'Full Stack Development',
    dueDate: '2026-08-15',
    assignedDate: '2026-07-30',
    status: 'pending',
    priority: 'high',
    source: 'mentor',
    assignedBy: 'Dr. Priya Sharma',
    description: 'Submit the 2-page project proposal with abstract, methodology, and expected outcomes.',
  },
  {
    id: 'T004',
    title: 'Review Computer Networks Notes',
    subject: 'Computer Networks',
    dueDate: '2026-08-03',
    assignedDate: '2026-07-25',
    status: 'completed',
    priority: 'low',
    source: 'ai',
    assignedBy: 'AI Suggestion',
    completedDate: '2026-08-01',
    description: 'Cover OSI model, TCP/IP stack, and basic subnetting.',
  },
  {
    id: 'T005',
    title: 'Read Chapter 5 — Computer Organization',
    subject: 'Computer Organization & Design',
    dueDate: '2026-08-08',
    assignedDate: '2026-07-31',
    status: 'upcoming',
    priority: 'medium',
    source: 'mentor',
    assignedBy: 'Dr. Priya Sharma',
    description: 'Read and summarize Chapter 5 on CPU pipeline hazards.',
  },
];

// Mentee Meetings — menteeStatus: pending | accepted | declined | completed
export const menteeMeetings = [
  {
    id: 'M001',
    title: 'Monthly Mentorship Session',
    mentor: 'Dr. Priya Sharma',
    date: '2026-08-05',
    time: '10:00 AM',
    duration: '45 min',
    mode: 'Online',
    link: 'https://meet.google.com/abc-defg-hij',
    topic: 'SQL Window Functions + Task Review',
    menteeStatus: 'pending', // awaiting mentee acceptance
    declineReason: null,
    completionNotes: null,
  },
  {
    id: 'M002',
    title: 'Career Guidance Session',
    mentor: 'Dr. Priya Sharma',
    date: '2026-08-12',
    time: '11:00 AM',
    duration: '30 min',
    mode: 'In-Person',
    link: null,
    venue: 'Block 1, Room 204',
    topic: 'Internship Planning for Semester 3',
    menteeStatus: 'accepted',
    declineReason: null,
    completionNotes: null,
  },
  {
    id: 'M003',
    title: 'Mid-Term Review',
    mentor: 'Dr. Priya Sharma',
    date: '2026-07-15',
    time: '10:00 AM',
    duration: '45 min',
    mode: 'Online',
    link: 'https://meet.google.com/xyz-uvwx-yz1',
    topic: 'Mid-term Review',
    menteeStatus: 'completed',
    declineReason: null,
    completionNotes: 'Discussed DBMS performance. Student is progressing well. Assigned SQL practice set.',
  },
  {
    id: 'M004',
    title: 'Goal Setting Q3',
    mentor: 'Dr. Priya Sharma',
    date: '2026-07-18',
    time: '11:00 AM',
    duration: '30 min',
    mode: 'In-Person',
    link: null,
    venue: 'Faculty Cabin #3, 4th Floor',
    topic: 'Goal Setting Q3',
    menteeStatus: 'completed',
    declineReason: null,
    completionNotes: 'Set internship goals for next semester. Student should start LeetCode practice.',
  },
];

export const chatMessages = [
  { id: 1, sender: 'mentor', name: 'Dr. Priya Sharma', text: 'Hello Anand! How are you finding the new trimester so far?', time: '09:32 AM', date: 'Today', read: true },
  { id: 2, sender: 'mentee', name: 'S Anand', text: "Good morning, Ma'am! It's going well. Full Stack Development is quite interesting.", time: '09:35 AM', date: 'Today', read: true },
  { id: 3, sender: 'mentor', name: 'Dr. Priya Sharma', text: "Great! I noticed your DBMS score dipped a little in the last internal. Have you been keeping up with the SQL practice exercises?", time: '09:37 AM', date: 'Today', read: true },
  { id: 4, sender: 'mentee', name: 'S Anand', text: 'I have been, but window functions are giving me trouble. Could we perhaps cover that in our next session?', time: '09:40 AM', date: 'Today', read: true },
  { id: 5, sender: 'mentor', name: 'Dr. Priya Sharma', text: "Absolutely, I've added it to our agenda for tomorrow's meeting. Also, please complete the assignment I assigned — it's due Friday.", time: '09:42 AM', date: 'Today', read: true },
  { id: 6, sender: 'mentee', name: 'S Anand', text: "Sure Ma'am, I'll make sure it is submitted on time. Thank you!", time: '09:44 AM', date: 'Today', read: false },
];

// ---- MENTOR DATA ----
export const mentorProfile = {
  id: 'FAC001',
  name: 'Dr. Priya Sharma',
  dept: 'MCA', institution: 'Tech University - North Campus',
  designation: 'Assistant Professor',
  email: 'priya.sharma@techuniversity.in',
  phone: '+91 98765 11111',
  menteeCount: 10,
  maxMentees: 20,
  avatar: 'PS',
};

export const assignedMentees = [
  {
    id: 'STU001', name: 'S Anand', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - South Campus', rollNo: '23MCA0142',
    cgpa: 8.7, attendance: 97.4, pendingTasks: 2, riskStatus: 'low', lastMeeting: '2026-07-15',
    email: 'anand.s@techuniversity.in', phone: '+91 98765 43210',
    weakSubjects: ['Database Management', 'Computer Networks'],
    lastMessage: "Sure Ma'am, I'll make sure it is submitted.", lastMessageTime: '09:44 AM', unreadCount: 0,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 56, total: 58, percent: 96.55 },
      { subject: 'Computer Organization And Design', code: 'MCA401-1', attended: 35, total: 36, percent: 97.22 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 59, total: 61, percent: 96.72 },
    ],
    tasks: [
      { id: 'T001', title: 'DBMS Assignment', status: 'pending', dueDate: '2026-08-05' },
      { id: 'T003', title: 'Project Proposal', status: 'pending', dueDate: '2026-08-15' },
    ],
  },
  {
    id: 'STU002', name: 'Meera Nair', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', rollNo: '23MCA0098',
    cgpa: 6.1, attendance: 65.3, pendingTasks: 5, riskStatus: 'high', lastMeeting: '2026-07-01',
    email: 'meera.n@techuniversity.in', phone: '+91 98765 22222',
    weakSubjects: ['Computer Organization', 'Full Stack Development', 'DBMS'],
    lastMessage: 'Ok Mam, I will attend from tomorrow.', lastMessageTime: '08:15 AM', unreadCount: 3,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 32, total: 58, percent: 55.17 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 38, total: 61, percent: 62.29 },
      { subject: 'Computer Organization And Design', code: 'MCA401-1', attended: 22, total: 36, percent: 61.11 },
    ],
    tasks: [
      { id: 'TM1', title: 'Attendance Recovery Plan', status: 'pending', dueDate: '2026-08-03' },
      { id: 'TM2', title: 'DBMS Practice Set', status: 'pending', dueDate: '2026-08-07' },
      { id: 'TM3', title: 'COD Assignment', status: 'pending', dueDate: '2026-08-10' },
      { id: 'TM4', title: 'Interview Prep', status: 'upcoming', dueDate: '2026-08-15' },
      { id: 'TM5', title: 'Career Goal Form', status: 'upcoming', dueDate: '2026-08-20' },
    ],
  },
  {
    id: 'STU003', name: 'Rohit Verma', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - North Campus', rollNo: '23MCA0203',
    cgpa: 7.5, attendance: 78.0, pendingTasks: 3, riskStatus: 'medium', lastMeeting: '2026-07-10',
    email: 'rohit.v@techuniversity.in', phone: '+91 98765 33333',
    weakSubjects: ['Computer Networks'],
    lastMessage: 'Thank you for the feedback sir.', lastMessageTime: 'Yesterday', unreadCount: 1,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 44, total: 58, percent: 75.86 },
      { subject: 'Computer Organization And Design', code: 'MCA401-1', attended: 28, total: 36, percent: 77.77 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 48, total: 61, percent: 78.68 },
    ],
    tasks: [
      { id: 'TR1', title: 'Networks Assignment', status: 'pending', dueDate: '2026-08-06' },
    ],
  },
  {
    id: 'STU004', name: 'Anjali Singh', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - South Campus', rollNo: '23MCA0155',
    cgpa: 9.2, attendance: 98.0, pendingTasks: 0, riskStatus: 'low', lastMeeting: '2026-07-20',
    email: 'anjali.s@techuniversity.in', phone: '+91 98765 44444',
    weakSubjects: [],
    lastMessage: 'Sure, I have already started!', lastMessageTime: '2 days ago', unreadCount: 0,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 57, total: 58, percent: 98.27 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 60, total: 61, percent: 98.36 },
    ],
    tasks: [],
  },
  {
    id: 'STU005', name: 'Kiran Patel', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - East Campus', rollNo: '23MCA0267',
    cgpa: 5.8, attendance: 58.0, pendingTasks: 7, riskStatus: 'high', lastMeeting: '2026-06-28',
    email: 'kiran.p@techuniversity.in', phone: '+91 98765 55555',
    weakSubjects: ['DBMS', 'Full Stack Development', 'Computer Organization', 'HED'],
    lastMessage: 'I was not well ma\'am.', lastMessageTime: '3 days ago', unreadCount: 0,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 29, total: 58, percent: 50.0 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 33, total: 61, percent: 54.09 },
    ],
    tasks: [
      { id: 'TK1', title: 'Attendance Plan', status: 'pending', dueDate: '2026-08-02' },
      { id: 'TK2', title: 'DBMS Basics Revision', status: 'pending', dueDate: '2026-08-05' },
    ],
  },
  {
    id: 'STU006', name: 'Divya Krishnan', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - North Campus', rollNo: '23MCA0312',
    cgpa: 8.0, attendance: 88.5, pendingTasks: 1, riskStatus: 'low', lastMeeting: '2026-07-18',
    email: 'divya.k@techuniversity.in', phone: '+91 98765 66666',
    weakSubjects: ['Computer Networks'],
    lastMessage: 'Will submit by EOD.', lastMessageTime: 'Yesterday', unreadCount: 0,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 52, total: 58, percent: 89.65 },
      { subject: 'Full Stack Development', code: 'MCA413-1', attended: 54, total: 61, percent: 88.52 },
    ],
    tasks: [
      { id: 'TD1', title: 'Research Paper Summary', status: 'upcoming', dueDate: '2026-08-20' },
    ],
  },
  {
    id: 'STU007', name: 'Arjun Menon', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - South Campus', rollNo: '23MCA0321',
    cgpa: 7.2, attendance: 82.0, pendingTasks: 0, riskStatus: 'medium', lastMeeting: '2026-07-22',
    email: 'arjun.m@techuniversity.in', phone: '+91 98765 77777',
    weakSubjects: ['Operating Systems'],
    lastMessage: 'I submitted the proposal.', lastMessageTime: '3 hours ago', unreadCount: 1,
    attendance_detail: [
      { subject: 'Operating Systems', code: 'MCA412-1', attended: 45, total: 55, percent: 81.81 },
    ],
    tasks: [],
  },
  {
    id: 'STU008', name: 'Sneha Reddy', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - East Campus', rollNo: '23MCA0211',
    cgpa: 6.8, attendance: 71.0, pendingTasks: 2, riskStatus: 'medium', lastMeeting: '2026-06-15',
    email: 'sneha.r@techuniversity.in', phone: '+91 98765 88888',
    weakSubjects: ['Software Engineering'],
    lastMessage: 'When is the next meeting?', lastMessageTime: '1 day ago', unreadCount: 1,
    attendance_detail: [
      { subject: 'Software Engineering', code: 'MCA403-1', attended: 42, total: 59, percent: 71.18 },
    ],
    tasks: [
      { id: 'TS1', title: 'Agile Revision', status: 'pending', dueDate: '2026-08-04' },
    ],
  },
  {
    id: 'STU009', name: 'Vikram Bhat', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - North Campus', rollNo: '23MCA0110',
    cgpa: 5.2, attendance: 52.0, pendingTasks: 4, riskStatus: 'high', lastMeeting: '2026-05-10',
    email: 'vikram.b@techuniversity.in', phone: '+91 98765 99999',
    weakSubjects: ['Data Structures', 'DBMS', 'Computer Networks'],
    lastMessage: 'Sorry for missing the class.', lastMessageTime: '4 days ago', unreadCount: 0,
    attendance_detail: [
      { subject: 'Data Structures', code: 'MCA405-1', attended: 26, total: 50, percent: 52.00 },
    ],
    tasks: [
      { id: 'TV1', title: 'Data Structures Basics', status: 'pending', dueDate: '2026-08-01' },
      { id: 'TV2', title: 'Submit Medical Form', status: 'pending', dueDate: '2026-08-02' },
    ],
  },
  {
    id: 'STU010', name: 'Pooja Iyer', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - South Campus', rollNo: '23MCA0330',
    cgpa: 9.5, attendance: 99.0, pendingTasks: 0, riskStatus: 'low', lastMeeting: '2026-07-28',
    email: 'pooja.i@techuniversity.in', phone: '+91 98765 00000',
    weakSubjects: [],
    lastMessage: 'Got the highest marks!', lastMessageTime: 'Just now', unreadCount: 2,
    attendance_detail: [
      { subject: 'Advanced Database Technologies', code: 'MCA411-1', attended: 58, total: 58, percent: 100 },
    ],
    tasks: [],
  },
];

// Per-mentee personalized AI task suggestions
export const aiSuggestionsPerMentee = {
  'STU001': [
    {
      id: 'AI-001-1', title: 'SQL Window Functions Practice Set',
      description: 'Targeted 15-question practice set covering LAG, LEAD, RANK, and DENSE_RANK. Based on DBMS internal score of 87/100.',
      subject: 'Advanced Database Technologies', priority: 'high',
      reason: 'Internal score 87/100 — gap in window functions detected from assessment patterns.',
    },
    {
      id: 'AI-001-2', title: 'Computer Networks — OSI Model Deep Dive',
      description: 'Self-reported weak area. 3 module study guide covering OSI, TCP/IP, and subnetting exercises.',
      subject: 'Computer Networks', priority: 'medium',
      reason: 'Student self-reported Computer Networks as a weak subject in profile.',
    },
    {
      id: 'AI-001-3', title: 'LeetCode — Array & String Problems (Easy)',
      description: '10 curated problems to build interview-readiness for product company placements.',
      subject: 'Career Development', priority: 'medium',
      reason: 'Career goal is product company — coding practice is the #1 differentiator.',
    },
  ],
  'STU002': [
    {
      id: 'AI-002-1', title: 'Attendance Recovery Action Plan',
      description: 'Structured daily attendance commitment sheet + mentor accountability check-in form.',
      subject: 'General', priority: 'high',
      reason: 'Attendance at 65.3% — critical risk. Needs immediate structured intervention.',
    },
    {
      id: 'AI-002-2', title: 'DBMS Basics Revision — ER Diagrams & Normalization',
      description: 'Back-to-basics module for foundational DBMS concepts that are weak.',
      subject: 'Advanced Database Technologies', priority: 'high',
      reason: 'Subject attendance at 55% — high absence correlates with conceptual gaps.',
    },
    {
      id: 'AI-002-3', title: 'FSD — HTML/CSS/JS Foundations Refresher',
      description: 'Quick 5-topic refresher module targeting the most commonly tested FSD concepts.',
      subject: 'Full Stack Development', priority: 'medium',
      reason: 'FSD attendance at 62% — missing foundational lectures early in semester.',
    },
  ],
  'STU003': [
    {
      id: 'AI-003-1', title: 'Computer Networks — TCP/IP and Routing Protocols',
      description: 'Focused study module on routing, subnetting, and IP addressing with solved examples.',
      subject: 'Computer Networks', priority: 'high',
      reason: 'Self-reported weak subject. Attendance is borderline at 78%.',
    },
    {
      id: 'AI-003-2', title: 'DBMS — Transactions and Concurrency Control',
      description: 'Practice problems on ACID properties, serializability, and lock-based protocols.',
      subject: 'Advanced Database Technologies', priority: 'medium',
      reason: 'Attendance at 75.86% — borderline. Concurrency is an upcoming exam topic.',
    },
  ],
  'STU004': [
    {
      id: 'AI-004-1', title: 'Research Paper Writing — IEEE Format',
      description: 'Guide and template for writing a semester research paper in IEEE format.',
      subject: 'Academic Development', priority: 'low',
      reason: 'High performer (9.2 CGPA) — next step is research and publication readiness.',
    },
  ],
  'STU005': [
    {
      id: 'AI-005-1', title: 'URGENT: Attendance Warning Letter Response',
      description: 'Write and submit a formal explanation for attendance below 60% threshold.',
      subject: 'General', priority: 'high',
      reason: 'Attendance 58% — below minimum threshold. Formal response required.',
    },
    {
      id: 'AI-005-2', title: 'DBMS Crash Course — Basics Only',
      description: 'Minimal viable study plan covering only the most critical DBMS topics for exams.',
      subject: 'Advanced Database Technologies', priority: 'high',
      reason: 'Attendance 50% in DBMS — needs a targeted catch-up plan.',
    },
    {
      id: 'AI-005-3', title: 'FSD — JavaScript Fundamentals',
      description: 'Core JS concepts: closures, promises, async/await — 5 short exercises.',
      subject: 'Full Stack Development', priority: 'medium',
      reason: 'FSD attendance 54% — JS basics are foundational and will appear in exams.',
    },
  ],
  'STU006': [
    {
      id: 'AI-006-1', title: 'Computer Networks — Revision Module',
      description: 'Comprehensive revision module for self-reported weak area.',
      subject: 'Computer Networks', priority: 'medium',
      reason: 'Self-reported weak subject in profile preferences.',
    },
    {
      id: 'AI-006-2', title: 'Open Source Contribution Guide',
      description: 'Step-by-step guide to making a first open source contribution on GitHub.',
      subject: 'Career Development', priority: 'low',
      reason: 'Good performer with consistent attendance — ready for extracurricular growth.',
    },
  ],
};

// Mentor meetings — status flow: pending_acceptance → upcoming → completed
export const mentorMeetings = [
  // Pending acceptance (mentor assigned, waiting for mentee)
  {
    id: 'MM001', menteeId: 'STU001', mentee: 'S Anand', menteeProg: '1MCA A',
    date: '2026-08-05', time: '10:00 AM', duration: '45 min',
    topic: 'SQL Window Functions + Task Review', mode: 'Online',
    link: 'https://meet.google.com/abc-defg-hij',
    status: 'pending_acceptance', menteeResponse: null, completionNotes: null,
  },
  {
    id: 'MM002', menteeId: 'STU002', mentee: 'Meera Nair', menteeProg: '1MCA A',
    date: '2026-08-02', time: '09:00 AM', duration: '30 min',
    topic: 'Urgent: Attendance Improvement Plan', mode: 'In-Person',
    link: null, venue: 'HOD Office, Main Block',
    status: 'pending_acceptance', menteeResponse: null, completionNotes: null,
  },
  // Upcoming (mentee accepted)
  {
    id: 'MM003', menteeId: 'STU003', mentee: 'Rohit Verma', menteeProg: '1MCA B',
    date: '2026-08-03', time: '11:30 AM', duration: '45 min',
    topic: 'Career Guidance - Backend Development', mode: 'In-Person',
    link: null, venue: 'Block 2, Room 405',
    status: 'upcoming', menteeResponse: 'accepted', completionNotes: null,
  },
  {
    id: 'MM004', menteeId: 'STU004', mentee: 'Anjali Singh', menteeProg: '1MCA A',
    date: '2026-08-05', time: '02:00 PM', duration: '30 min',
    topic: 'Research Paper Discussion', mode: 'Online',
    link: 'https://meet.google.com/res-paper-dis',
    status: 'upcoming', menteeResponse: 'accepted', completionNotes: null,
  },
  // Completed (with notes)
  {
    id: 'MM005', menteeId: 'STU001', mentee: 'S Anand', menteeProg: '1MCA A',
    date: '2026-07-15', time: '10:00 AM', duration: '45 min',
    topic: 'Mid-term Review', mode: 'Online',
    link: 'https://meet.google.com/mid-review',
    status: 'completed', menteeResponse: 'accepted',
    completionNotes: 'Discussed DBMS performance. Student is progressing well. Assigned SQL window functions practice set. Student to improve on time management.',
  },
  {
    id: 'MM006', menteeId: 'STU006', mentee: 'Divya Krishnan', menteeProg: '1MCA C',
    date: '2026-07-18', time: '11:00 AM', duration: '30 min',
    topic: 'Goal Setting Q3', mode: 'In-Person',
    link: null,
    status: 'completed', menteeResponse: 'accepted',
    completionNotes: 'Set internship goals for next semester. Student should start LeetCode practice from August onwards.',
  },
];

// Mentor assigned tasks (per mentee)
export const mentorAssignedTasks = {
  'STU001': [
    { id: 'AT001', title: 'DBMS Assignment — SQL Window Functions', subject: 'Advanced Database Technologies', dueDate: '2026-08-05', priority: 'high', status: 'pending', assignedOn: '2026-07-28' },
    { id: 'AT003', title: 'Submit Project Proposal', subject: 'Full Stack Development', dueDate: '2026-08-15', priority: 'high', status: 'pending', assignedOn: '2026-07-30' },
  ],
  'STU002': [
    { id: 'AT101', title: 'Attendance Recovery Plan Document', subject: 'General', dueDate: '2026-08-03', priority: 'high', status: 'pending', assignedOn: '2026-07-27' },
    { id: 'AT102', title: 'DBMS Basics Revision', subject: 'Advanced Database Technologies', dueDate: '2026-08-07', priority: 'high', status: 'pending', assignedOn: '2026-07-29' },
    { id: 'AT103', title: 'COD Assignment Chapter 3', subject: 'Computer Organization & Design', dueDate: '2026-08-10', priority: 'medium', status: 'pending', assignedOn: '2026-07-30' },
  ],
  'STU003': [
    { id: 'AT201', title: 'Networks Assignment', subject: 'Computer Networks', dueDate: '2026-08-06', priority: 'high', status: 'pending', assignedOn: '2026-07-28' },
  ],
  'STU004': [], 'STU005': [], 'STU006': [],
};

// ---- HOD DATA ----
export const allStudents = [
  { id: 'STU001', name: 'S Anand', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Dr. Priya Sharma', cgpa: 8.7, attendance: 97.4, riskStatus: 'low', pendingTasks: 2 },
  { id: 'STU002', name: 'Meera Nair', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 6.1, attendance: 65.3, riskStatus: 'high', pendingTasks: 5 },
  { id: 'STU003', name: 'Rohit Verma', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Dr. Priya Sharma', cgpa: 7.5, attendance: 78.0, riskStatus: 'medium', pendingTasks: 3 },
  { id: 'STU004', name: 'Anjali Singh', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Dr. Priya Sharma', cgpa: 9.2, attendance: 98.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU005', name: 'Kiran Patel', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 5.8, attendance: 58.0, riskStatus: 'high', pendingTasks: 7 },
  { id: 'STU006', name: 'Divya Krishnan', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Dr. Priya Sharma', cgpa: 8.0, attendance: 88.5, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU007', name: 'Arjun Menon', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: null, cgpa: 7.2, attendance: 82.0, riskStatus: 'medium', pendingTasks: 0 },
  { id: 'STU008', name: 'Sneha Reddy', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: null, cgpa: 6.8, attendance: 71.0, riskStatus: 'medium', pendingTasks: 0 },
  { id: 'STU009', name: 'Vikram Bhat', program: '1MCA A', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 5.2, attendance: 52.0, riskStatus: 'high', pendingTasks: 0 },
  { id: 'STU010', name: 'Pooja Iyer', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 9.5, attendance: 99.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU011', name: 'Rajesh Kumar', program: '2BCA A', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: null, cgpa: 6.5, attendance: 74.0, riskStatus: 'medium', pendingTasks: 1 },
  { id: 'STU012', name: 'Simran Kaur', program: '2BCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Dr. Kavitha M', cgpa: 8.9, attendance: 91.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU013', name: 'Aman Gupta', program: '3BSc CS', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 7.1, attendance: 80.5, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU014', name: 'Priya Desai', program: '1MSc CS', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: null, cgpa: 9.1, attendance: 95.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU015', name: 'Rahul Bose', program: '2MCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Prof. Suresh Babu', cgpa: 5.5, attendance: 60.0, riskStatus: 'high', pendingTasks: 4 },
  { id: 'STU016', name: 'Neha Sharma', program: '1BCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: null, cgpa: 8.2, attendance: 85.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU017', name: 'Vikas Jain', program: '3BCA C', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Kavitha M', cgpa: 6.9, attendance: 72.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU018', name: 'Anita Roy', program: '1MSc DS', department: 'Data Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 8.5, attendance: 88.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU019', name: 'Sunil Chhetri', program: '2MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. Suresh Babu', cgpa: 7.8, attendance: 81.0, riskStatus: 'medium', pendingTasks: 0 },
  { id: 'STU020', name: 'Aditi Rao', program: '2BSc CS', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: null, cgpa: 9.4, attendance: 96.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU021', name: 'Tarun Singh', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 4.8, attendance: 45.0, riskStatus: 'high', pendingTasks: 6 },
  { id: 'STU022', name: 'Meghna Das', program: '3BCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 8.1, attendance: 89.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU023', name: 'Karan Johar', program: '1MSc CS', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: null, cgpa: 6.2, attendance: 68.0, riskStatus: 'high', pendingTasks: 3 },
  { id: 'STU024', name: 'Sonia Gandhi', program: '2BCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Dr. Kavitha M', cgpa: 7.6, attendance: 79.0, riskStatus: 'medium', pendingTasks: 1 },
  { id: 'STU025', name: 'Rahul Dravid', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: null, cgpa: 8.8, attendance: 92.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU026', name: 'Alia Bhatt', program: '1BCA A', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 7.9, attendance: 88.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU027', name: 'Ranbir Kapoor', program: '3MCA B', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: 'Prof. A. Rajan', cgpa: 5.4, attendance: 65.0, riskStatus: 'high', pendingTasks: 4 },
  { id: 'STU028', name: 'Deepika Padukone', program: '2MSc CS', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: null, cgpa: 9.6, attendance: 98.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU029', name: 'Ranveer Singh', program: '1BSc CS', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Kavitha M', cgpa: 6.8, attendance: 70.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU030', name: 'Hrithik Roshan', program: '3BCA C', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 8.4, attendance: 85.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU031', name: 'Priyanka Chopra', program: '2MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. Suresh Babu', cgpa: 9.1, attendance: 93.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU032', name: 'Shahrukh Khan', program: '1MSc DS', department: 'Data Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 7.2, attendance: 78.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU033', name: 'Salman Khan', program: '3BSc CS', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 5.9, attendance: 58.0, riskStatus: 'high', pendingTasks: 5 },
  { id: 'STU034', name: 'Aamir Khan', program: '2BCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 8.8, attendance: 90.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU035', name: 'Katrina Kaif', program: '1MCA C', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Kavitha M', cgpa: 6.5, attendance: 72.0, riskStatus: 'medium', pendingTasks: 1 },
  { id: 'STU036', name: 'Akshay Kumar', program: '2MSc CS', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 7.5, attendance: 81.0, riskStatus: 'medium', pendingTasks: 0 },
  { id: 'STU037', name: 'Kareena Kapoor', program: '3MCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. Suresh Babu', cgpa: 8.3, attendance: 86.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU038', name: 'Amitabh Bachchan', program: '1BCA B', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 9.8, attendance: 100.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU039', name: 'Ajay Devgn', program: '2BSc CS', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 6.2, attendance: 66.0, riskStatus: 'high', pendingTasks: 3 },
  { id: 'STU040', name: 'Kajol Devgn', program: '3MSc DS', department: 'Data Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 8.0, attendance: 84.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU041', name: 'Anushka Sharma', program: '1MCA B', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Kavitha M', cgpa: 8.7, attendance: 92.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU042', name: 'Virat Kohli', program: '2BCA C', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 7.1, attendance: 76.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU043', name: 'MS Dhoni', program: '3MSc CS', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. Suresh Babu', cgpa: 9.0, attendance: 95.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU044', name: 'Rohit Sharma', program: '1BSc CS', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 5.1, attendance: 51.0, riskStatus: 'high', pendingTasks: 6 },
  { id: 'STU045', name: 'Hardik Pandya', program: '2MCA C', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 6.7, attendance: 73.0, riskStatus: 'medium', pendingTasks: 1 },
  { id: 'STU046', name: 'KL Rahul', program: '3BCA A', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. A. Rajan', cgpa: 7.8, attendance: 82.0, riskStatus: 'medium', pendingTasks: 0 },
  { id: 'STU047', name: 'Jasprit Bumrah', program: '1MSc DS', department: 'Data Science', institution: 'Tech University - North Campus', mentor: 'Dr. Kavitha M', cgpa: 8.5, attendance: 89.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU048', name: 'Rishabh Pant', program: '2BSc CS', department: 'Computer Science', institution: 'Tech University - South Campus', mentor: null, cgpa: 6.4, attendance: 69.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU049', name: 'Smriti Mandhana', program: '3MCA B', department: 'Computer Science', institution: 'Tech University - East Campus', mentor: 'Prof. Suresh Babu', cgpa: 9.3, attendance: 97.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU050', name: 'Harmanpreet Kaur', program: '1BCA C', department: 'Computer Science', institution: 'Tech University - North Campus', mentor: 'Dr. Priya Sharma', cgpa: 7.4, attendance: 80.0, riskStatus: 'medium', pendingTasks: 1 },

  { id: 'STU051', name: 'Alice Walker', program: '1MSc DS', department: 'Data Science', institution: 'Tech University - South Campus', mentor: 'Dr. Alan Turing', cgpa: 8.9, attendance: 92.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU052', name: 'Bob Singer', program: '2MSc DS', department: 'Data Science', institution: 'Tech University - East Campus', mentor: 'Dr. Grace Hopper', cgpa: 6.5, attendance: 71.0, riskStatus: 'medium', pendingTasks: 2 },
  { id: 'STU053', name: 'Charlie Day', program: '1BBA A', department: 'Management', institution: 'Tech University - North Campus', mentor: 'Prof. Philip Kotler', cgpa: 7.8, attendance: 85.0, riskStatus: 'low', pendingTasks: 1 },
  { id: 'STU054', name: 'Diana Prince', program: '2MBA B', department: 'Management', institution: 'Tech University - South Campus', mentor: 'Dr. Peter Drucker', cgpa: 9.5, attendance: 99.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU055', name: 'Evan Peters', program: '1MSc DS', department: 'Data Science', institution: 'Tech University - East Campus', mentor: null, cgpa: 5.4, attendance: 60.0, riskStatus: 'high', pendingTasks: 4 },
  { id: 'STU056', name: 'Fiona Gallagher', program: '1BBA B', department: 'Management', institution: 'Tech University - North Campus', mentor: 'Prof. Philip Kotler', cgpa: 8.1, attendance: 88.0, riskStatus: 'low', pendingTasks: 0 },
  { id: 'STU057', name: 'George Lucas', program: '2MBA A', department: 'Management', institution: 'Tech University - South Campus', mentor: null, cgpa: 6.9, attendance: 75.0, riskStatus: 'medium', pendingTasks: 3 },
  { id: 'STU058', name: 'Hannah Montana', program: '2MSc DS', department: 'Data Science', institution: 'Tech University - East Campus', mentor: 'Dr. Alan Turing', cgpa: 9.1, attendance: 95.0, riskStatus: 'low', pendingTasks: 0 },
];

export const allFacultyMentors = [
  { id: 'FAC001', name: 'Dr. Priya Sharma', dept: 'Computer Science', institution: 'Tech University - South Campus', assigned: 6, max: 20, available: 14 },
  { id: 'FAC002', name: 'Prof. A. Rajan', dept: 'Computer Science', institution: 'Tech University - East Campus', assigned: 8, max: 20, available: 12 },
  { id: 'FAC003', name: 'Dr. Kavitha M', dept: 'Computer Science', institution: 'Tech University - North Campus', assigned: 2, max: 20, available: 18 },
  { id: 'FAC004', name: 'Prof. Suresh Babu', dept: 'Computer Science', institution: 'Tech University - South Campus', assigned: 0, max: 20, available: 20 },
  { id: 'FAC005', name: 'Dr. Alan Turing', dept: 'Data Science', institution: 'Tech University - East Campus', assigned: 5, max: 20, available: 15 },
  { id: 'FAC006', name: 'Dr. Grace Hopper', dept: 'Data Science', institution: 'Tech University - North Campus', assigned: 3, max: 20, available: 17 },
  { id: 'FAC007', name: 'Prof. Philip Kotler', dept: 'Management', institution: 'Tech University - South Campus', assigned: 8, max: 20, available: 12 },
  { id: 'FAC008', name: 'Dr. Peter Drucker', dept: 'Management', institution: 'Tech University - East Campus', assigned: 4, max: 20, available: 16 },
  { id: 'FAC009', name: 'Dr. Ramesh Kumar', dept: 'Computer Science', institution: 'Tech University - North Campus', assigned: 5, max: 20, available: 15 },
  { id: 'FAC010', name: 'Prof. Sunita Rao', dept: 'Computer Science', institution: 'Tech University - South Campus', assigned: 7, max: 20, available: 13 },
  { id: 'FAC011', name: 'Dr. Anand Verma', dept: 'Computer Science', institution: 'Tech University - East Campus', assigned: 4, max: 20, available: 16 },
  { id: 'FAC012', name: 'Dr. Rajesh Khanna', dept: 'Data Science', institution: 'Tech University - North Campus', assigned: 6, max: 20, available: 14 },
  { id: 'FAC013', name: 'Prof. Meena Iyer', dept: 'Data Science', institution: 'Tech University - South Campus', assigned: 9, max: 20, available: 11 },
  { id: 'FAC014', name: 'Dr. Vikram Singh', dept: 'Data Science', institution: 'Tech University - East Campus', assigned: 2, max: 20, available: 18 },
  { id: 'FAC015', name: 'Prof. Anil Desai', dept: 'Management', institution: 'Tech University - North Campus', assigned: 5, max: 20, available: 15 },
  { id: 'FAC016', name: 'Dr. Neha Sharma', dept: 'Management', institution: 'Tech University - South Campus', assigned: 3, max: 20, available: 17 },
  { id: 'FAC017', name: 'Dr. Suresh Pillai', dept: 'Computer Science', institution: 'Tech University - North Campus', assigned: 8, max: 20, available: 12 },
  { id: 'FAC018', name: 'Prof. Lakshmi N', dept: 'Data Science', institution: 'Tech University - East Campus', assigned: 4, max: 20, available: 16 },
  { id: 'FAC019', name: 'Dr. Arun Jaitley', dept: 'Management', institution: 'Tech University - North Campus', assigned: 7, max: 20, available: 13 },
  { id: 'FAC020', name: 'Prof. Karthik S', dept: 'Computer Science', institution: 'Tech University - South Campus', assigned: 1, max: 20, available: 19 },
];

// ---- ADMIN DATA ----
export const tenants = [
  { id: 'T001', name: 'Tech University - North Campus', code: 'TU-NRH', branches: 12, users: 4820, status: 'active', plan: 'Enterprise' },
  { id: 'T002', name: 'Tech University - South Campus', code: 'TU-STH', branches: 4, users: 1200, status: 'active', plan: 'Professional' },
  { id: 'T003', name: 'Tech University - East Campus', code: 'TU-EST', branches: 3, users: 980, status: 'trial', plan: 'Trial' },
];

export const aiSettings = {
  maxAiTasksPerStudent: 5,
  cronJobTime: '02:00 AM',
  aiTaskCooldownDays: 7,
  bufferPoolSize: 50,
  enableAutoAssign: true,
  enableAiSuggestions: true,
  riskThresholdAttendance: 75,
  riskThresholdCgpa: 6.0,
};

export const reportData = {
  engagement: [
    { month: 'Apr', mentors: 78, mentees: 62 },
    { month: 'May', mentors: 82, mentees: 71 },
    { month: 'Jun', mentors: 88, mentees: 79 },
    { month: 'Jul', mentors: 91, mentees: 85 },
  ],
  taskCompletion: [
    { dept: 'MCA', institution: 'Tech University - North Campus', rate: 78 },
    { dept: 'BCA', institution: 'Tech University - South Campus', rate: 71 },
    { dept: 'BSc CS', institution: 'Tech University - East Campus', rate: 82 },
    { dept: 'MSc CS', institution: 'Tech University - North Campus', rate: 88 },
    { dept: 'MSc DS', institution: 'Tech University - South Campus', rate: 76 },
  ],
  mentorActivity: [
    { name: 'Dr. Priya Sharma', meetings: 24, tasks: 48, notes: 18 },
    { name: 'Prof. A. Rajan', meetings: 19, tasks: 41, notes: 14 },
    { name: 'Dr. Kavitha M', meetings: 8, tasks: 12, notes: 6 },
    { name: 'Prof. Suresh Babu', meetings: 0, tasks: 0, notes: 0 },
  ],
};
