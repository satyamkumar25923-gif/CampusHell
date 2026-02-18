export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatarUrl: string;
  department: string;
  semester: number;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  professor: string;
  attendance: {
    attended: number;
    total: number;
    percentage: number;
  };
  grade: string;
  credits: number;
  schedule: string; // e.g., "Mon, Wed 10:00 AM"
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'academic' | 'event' | 'admin';
  content: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
}

export interface ChatChannel {
  id: string;
  name: string;
  type: 'subject' | 'class-official' | 'class-unofficial' | 'dm';
  lastMessage?: string;
  unreadCount?: number;
}

export enum AnalyticsPeriod {
  SEMESTER = 'Semester',
  YEAR = 'Year',
}