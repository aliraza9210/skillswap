export interface User {
  _id: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  profile: {
    fullName: string;
    bio?: string;
    location?: string;
    timezone?: string;
    languages?: string[];
    experience?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    education?: string;
    profession?: string;
    avatarUrl?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    portfolio?: string[];
  };
  skillsTeach: Skill[];
  skillsLearn: Skill[];
  stats: {
    rating: number;
    totalReviews: number;
    completedExchanges: number;
    teachingSessions: number;
    learningSessions: number;
    responseRate: number;
  };
  verification: { email: boolean; phone: boolean };
  isActive: boolean;
  isSuspended: boolean;
  isProfileComplete: boolean;
  lastActive?: string;
  createdAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  slug: string;
  category: Category;
  description?: string;
  icon?: string;
  popularity: number;
  isActive: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  order: number;
  isActive: boolean;
}

export interface MatchResult {
  user: User;
  score: number;
  breakdown: {
    mutualSkillMatch: number;
    categoryOverlap: number;
    availabilityCompat: number;
    experienceCompat: number;
    trustScore: number;
  };
  matchReasons: string[];
}
