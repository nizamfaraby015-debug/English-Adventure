export type QuestionType = 'guess_picture' | 'match_vocab' | 'arrange_words' | 'listening' | 'multiple_choice';

export interface Question {
  id: string;
  class: number;
  level: string;
  stage: number;
  type: QuestionType;
  question: string;
  options: string[];
  answer: string;
  image?: string;
  audioText?: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  coins: number;
  stars: number;
  progress: Record<number, Record<string, Record<number, number>>>; // class -> level -> stage -> stars (0-3)
}

export type ScreenState = 
  | 'splash'
  | 'home' 
  | 'profile' 
  | 'world_map' 
  | 'level_select' 
  | 'stage_select' 
  | 'game' 
  | 'score'
  | 'match_world_map'
  | 'match_level_select'
  | 'match_stage_select'
  | 'match_game';
