export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  title?: string;
  skills: Skill[];
  activePaths: string[];
  completedPaths: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 0-100
  lastPracticed?: string; // ISO date string
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedHours: number;
  modules: Module[];
  skills: string[];
  createdBy: string;
  createdAt: string; // ISO date string
  popularity: number; // number of users
  tags: string[];
  imageUrl?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
  estimatedHours: number;
  completed: boolean;
  progress: number; // 0-100
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'course' | 'book' | 'tutorial';
  url: string;
  platform?: string;
  duration?: number; // in minutes
  completed: boolean;
}

export interface UserProgress {
  userId: string;
  pathId: string;
  startedAt: string; // ISO date string
  lastUpdatedAt: string; // ISO date string
  progress: number; // 0-100
  completedModules: string[];
  timeSpent: number; // in minutes
  notes?: string;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  targetDate: string; // ISO date string
  relatedPaths: string[];
  completed: boolean;
  progress: number; // 0-100
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string; // ISO date string
}