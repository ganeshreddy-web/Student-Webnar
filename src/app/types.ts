export interface Webinar {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorTitle: string;
  instructorAvatar: string;
  date: string;
  time: string;
  duration: number; // in minutes
  category: string;
  status: 'upcoming' | 'live' | 'completed';
  maxAttendees: number;
  registeredCount: number;
  thumbnail: string;
  liveStreamUrl?: string;
  recordingUrl?: string;
  materials?: Material[];
}

export interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'slides' | 'document';
  url: string;
  size: string;
}

export interface Registration {
  id: string;
  webinarId: string;
  userId: string;
  userName: string;
  userEmail: string;
  registeredAt: string;
  attended: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar: string;
}
