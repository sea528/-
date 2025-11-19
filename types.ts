export enum AppMode {
  LOGIN = 'LOGIN',
  QUEST_LIFE = 'QUEST_LIFE',
  DITTO_PICK = 'DITTO_PICK',
  SNACK_SKILL = 'SNACK_SKILL',
}

export interface UserStats {
  level: number;
  xp: number;
  maxXp: number;
  attributes: {
    physical: number; // Health
    intellect: number; // Study
    social: number; // Networking
    wealth: number; // Finance
    mental: number; // Meditation
    creativity: number; // Hobby
  };
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: keyof UserStats['attributes'];
  xpReward: number;
  completed: boolean;
  isDaily: boolean;
}

export interface DecisionItem {
  id: string;
  title: string;
  optionA: { text: string; image: string; votes: number };
  optionB: { text: string; image: string; votes: number };
  influencerPick?: 'A' | 'B';
  influencerName?: string;
  category: string;
}

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  price: number; // in Won
  timeRequired: number; // in minutes
  sellerName: string;
  tags: string[];
  rating: number;
}
