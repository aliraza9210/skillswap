import { User, Skill } from './user.types';

export type MeetingProvider =
  | 'zoom'
  | 'whatsapp'
  | 'google_classroom'
  | 'google_meet'
  | 'screen_recording'
  | 'manual';

export interface Proposal {
  _id: string;
  sender: User;
  receiver: User;
  skillOffered: Skill;
  skillRequested: Skill;
  message: string;
  sessions: number;
  sessionDuration: number;
  preferredDays?: string[];
  preferredTime?: string;
  timezone?: string;
  startDate?: string;
  endDate?: string;
  meetingPreference: MeetingProvider;
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled' | 'expired';
  expiresAt: string;
  createdAt: string;
}

export interface AgreementParticipant {
  user: User;
  skillToTeach: Skill;
  skillToLearn: Skill;
  totalSessions: number;
  completedSessions: number;
  role: 'initiator' | 'responder';
}

export interface Agreement {
  _id: string;
  proposal: string;
  participants: AgreementParticipant[];
  title: string;
  terms?: string;
  durationDays?: number;
  meetingProvider: MeetingProvider;
  status: 'pending_acceptance' | 'active' | 'completed' | 'cancelled' | 'disputed';
  acceptedBy: string[];
  startDate?: string;
  endDate?: string;
  completedAt?: string;
  activityLog: Array<{ action: string; user: string; timestamp: string; metadata?: any }>;
  createdAt: string;
}

export interface Session {
  _id: string;
  agreement: string;
  teacher: User;
  learner: User;
  skill: Skill;
  title: string;
  description?: string;
  sessionNumber?: number;
  date: string;
  startTime: string;
  endTime?: string;
  duration: number;
  timezone?: string;
  meetingProvider?: MeetingProvider;
  meetingUrl?: string;
  meetingId?: string;
  passcode?: string;
  whatsappNumber?: string;
  classroomCode?: string;
  recordingUrl?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled' | 'missed';
  recording?: { url: string; duration: number };
  notes?: string;
  completedAt?: string;
  createdAt: string;
}

export interface Lecture {
  _id: string;
  lesson?: string;
  session?: string;
  agreement: string;
  uploader: User;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
  size?: number;
  format?: string;
  visibility: 'participants' | 'public';
  progress?: Array<{ user: string; watchedPercent: number; lastPosition: number; completed: boolean }>;
  userProgress?: { watchedPercent: number; lastPosition: number; completed: boolean };
  createdAt: string;
}

export interface Resource {
  _id: string;
  agreement: string;
  uploader: User;
  title: string;
  description?: string;
  fileUrl: string;
  fileType?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  createdAt: string;
}

export interface Lesson {
  _id: string;
  agreement: string;
  skill?: Skill;
  creator: User;
  lessonNumber: number;
  title: string;
  description?: string;
  content?: any[];
  isPublished: boolean;
  createdAt: string;
}

export interface Notification {
  _id: string;
  type: string;
  title: string;
  body: string;
  data?: any;
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

export interface Message {
  _id: string;
  conversation: string;
  sender: User;
  content: string;
  type: 'text' | 'file' | 'meetingLink' | 'sessionInfo' | 'system';
  attachments?: Array<{ url: string; name: string; size: number; type: string }>;
  readBy: Array<{ user: string; readAt: string }>;
  isDeleted: boolean;
  createdAt: string;
}

export interface Conversation {
  _id: string;
  participants: User[];
  agreement?: Agreement;
  lastMessage?: Message;
  unreadCount: Record<string, number>;
  createdAt: string;
}

export interface Review {
  _id: string;
  agreement: string;
  reviewer: User;
  reviewee: User;
  ratings: {
    overall: number;
    communication?: number;
    teachingQuality?: number;
    reliability?: number;
    knowledge?: number;
  };
  comment?: string;
  createdAt: string;
}
