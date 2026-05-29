export type DeckType = 'OFFICIAL' | 'SHARED' | 'PRIVATE';

export const isSharedDeckType = (deckType: DeckType | undefined) => deckType === 'SHARED';

export const isPrivateDeckType = (deckType: DeckType | undefined) => deckType === 'PRIVATE';

export interface Vocabulary {
  subId?: string;
  id: string;
  title: string;
  creator: string;
  wordCount: number;
  deckType?: DeckType;
  createdAt?: string;
  status: 'learning' | 'completed' | 'not-started';
  progress: {
    current: number;
    total: number;
  };
  score?: number;
  isCompany?: boolean;
  isPrivate?: boolean;
  completionCriteria?: number;
}

export interface DeckSearchResponseDto {
  subscriptionId: string;
  deckId: string;
  deckTitle: string;
  deckType: DeckType;
  ownerName: string;
  deckReqStudyCount?: number;
  correctCount?: number;
  totalWordCount: number;
  passed?: boolean;
  createDate: string;
  myWordCount: number;
}

export interface DeckSearchListResponseDto {
  decks: DeckSearchResponseDto[];
}

export interface WordSearchResponseDto {
  wordId: number;
  wordTerm: string;
  wordDescription: string;
}

export interface WordSearchListResponseDto {
  words: WordSearchResponseDto[];
}

export interface StudyWordResponseDto {
  wordId: number;
  wordTerm: string;
  wordDescription: string;
  wordExampleSentence: string;
}

export interface StudyWordListResponseDto {
  words: StudyWordResponseDto[];
}

export interface DeckEditResponseDto {
  deckTitle: string;
  deckType?: DeckType;
  deckReqStudyCount?: number;
  inDeck: WordSearchResponseDto[];
  notInDeck: WordSearchResponseDto[];
}

export interface DeckCreateRequestDto {
  deckTitle: string;
  deckReqStudyCount?: number;
  wordIds: number[];
}

export interface DeckUpdateRequestDto {
  deckTitle: string;
  wordIds: number[];
}

export interface AdminDeckUpdateRequestDto {
  deckTitle: string;
  deckReqStudyCount?: number;
  wordIds: number[];
}

export interface MyDeckCreateRequestDto {
  deckId: string;
}

export interface DeckCreateResponseDto {
  deckId: string;
  deckTitle: string;
  deckType: DeckType;
  totalWordCount: number;
}
