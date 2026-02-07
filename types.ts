
export type Page = 'home' | 'auth' | 'dashboard' | 'chat' | 'ai-search' | 'profile' | 'settings';

export enum Difficulty {
  FUNDAMENTAL = 'Fondamental',
  INTERMEDIATE = 'Intermédiaire',
  ADVANCED = 'Avancé'
}

export enum ResourceType {
  PDF = 'PDF',
  VIDEO = 'Vidéo',
  QUIZ = 'Quiz',
  EXERCISE = 'Exercice'
}

export interface Course {
  id: string;
  title: string;
  subject: Subject;
  date: string;
  author: string;
  description: string;
  difficulty: Difficulty;
  type: ResourceType;
  duration: string;
  isBookmarked?: boolean;
}

export interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: string;
  isAi?: boolean;
  sources?: { title: string; uri: string }[];
}

export enum Subject {
  REVUE_NS3 = 'Revue NS3',
  MATHS = 'Mathématiques',
  PHYSIQUE = 'Physique',
  SOCIALES = 'Sciences Sociales',
  PHILOSOPHIE = 'Philosophie'
}
