export type DeckType = 'OFFICIAL' | 'SHARED' | 'PRIVATE';

export interface Vocabulary {
  id: string;
  subId: string; // Subscription ID
  title: string;
  creator: string;
  status: 'completed' | 'learning' | 'not-started';
  progress: {
    current: number;
    total: number;
  };
  score?: number;
  wordCount: number;
  isCompany?: boolean;
  deckType?: DeckType;
  completionCriteria?: number;
}