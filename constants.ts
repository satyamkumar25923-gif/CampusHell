import { User, Course, Assignment, Notice, ChatChannel, ChatMessage } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex.rivera@university.edu',
  role: 'student',
  avatarUrl: 'https://picsum.photos/200/200',
  department: 'Computer Science',
  semester: 5,
};

export const COURSES: Course[] = [
  {
    id: 'c1',
    code: 'CS301',
    name: 'Data Structures & Algorithms',
    professor: 'Dr. Sarah Chen',
    attendance: { attended: 28, total: 32, percentage: 87.5 },
    grade: 'A',
    credits: 4,
    schedule: 'Mon, Wed 10:00 AM'
  },
  {
    id: 'c2',
    code: 'CS305',
    name: 'Database Systems',
    professor: 'Prof. James Wilson',
    attendance: { attended: 22, total: 30, percentage: 73.3 }, // Warning level
    grade: 'B+',
    credits: 3,
    schedule: 'Tue, Thu 02:00 PM'
  },
  {
    id: 'c3',
    code: 'MA201',
    name: 'Linear Algebra',
    professor: 'Dr. Emily Davis',
    attendance: { attended: 30, total: 30, percentage: 100 },
    grade: 'A-',
    credits: 3,
    schedule: 'Fri 09:00 AM'
  },
  {
    id: 'c4',
    code: 'CS310',
    name: 'Web Engineering',
    professor: 'Prof. Michael Brown',
    attendance: { attended: 25, total: 28, percentage: 89.2 },
    grade: 'A',
    credits: 4,
    schedule: 'Mon 01:00 PM'
  },
  {
    id: 'c5',
    code: 'HU101',
    name: 'Professional Ethics',
    professor: 'Dr. Lisa Taylor',
    attendance: { attended: 12, total: 15, percentage: 80.0 },
    grade: 'B',
    credits: 2,
    schedule: 'Wed 11:00 AM'
  }
];

export const ASSIGNMENTS: Assignment[] = [
  { id: 'a1', courseId: 'c1', title: 'Binary Tree Implementation', dueDate: '2024-05-20', status: 'pending' },
  { id: 'a2', courseId: 'c2', title: 'SQL Query Optimization', dueDate: '2024-05-22', status: 'pending' },
  { id: 'a3', courseId: 'c4', title: 'React Frontend Project', dueDate: '2024-05-25', status: 'submitted' },
];

export const NOTICES: Notice[] = [
  { id: 'n1', title: 'Mid-Semester Exam Schedule Released', date: '2024-05-15', category: 'academic', content: 'The schedule for the upcoming mid-semester exams has been published on the portal.' },
  { id: 'n2', title: 'Campus Hackathon Registration', date: '2024-05-14', category: 'event', content: 'Register for the annual hackathon before Friday. Teams of 4 allowed.' },
  { id: 'n3', title: 'Library Maintenance', date: '2024-05-10', category: 'admin', content: 'The central library will be closed for maintenance this Sunday.' },
];

export const CHAT_CHANNELS: ChatChannel[] = [
  { id: 'ch1', name: 'CS301 - Data Structures (Official)', type: 'subject', lastMessage: 'Assignment due next week!', unreadCount: 2 },
  { id: 'ch2', name: 'CS305 - Databases (Official)', type: 'subject', lastMessage: 'Exam syllabus updated.', unreadCount: 0 },
  { id: 'ch3', name: 'Class of 2025 (Official)', type: 'class-official', lastMessage: 'Convocation dates TBD.', unreadCount: 5 },
  { id: 'ch4', name: 'The Backbenchers (Unofficial)', type: 'class-unofficial', lastMessage: 'Anyone wanna grab coffee?', unreadCount: 12 },
  { id: 'ch5', name: 'Dr. Sarah Chen', type: 'dm', lastMessage: 'Please review my attendance.', unreadCount: 0 },
];

export const MOCK_MESSAGES: Record<string, ChatMessage[]> = {
  'ch1': [
    { id: 'm1', senderId: 'u2', senderName: 'Dr. Sarah Chen', content: 'Welcome to the course. Please check the syllabus.', timestamp: '10:00 AM' },
    { id: 'm2', senderId: 'u1', senderName: 'Alex Rivera', content: 'Will the slides be uploaded?', timestamp: '10:05 AM' },
  ],
  'ch4': [
    { id: 'm3', senderId: 'u3', senderName: 'John Doe', content: 'Is the lab cancelled?', timestamp: '09:00 AM' },
    { id: 'm4', senderId: 'u4', senderName: 'Jane Smith', content: 'I think so, the server is down.', timestamp: '09:02 AM' },
  ]
};