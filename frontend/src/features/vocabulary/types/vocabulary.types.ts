import type { DeckSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";

export interface Vocabulary {
  subId?: string;           //subscriptionId 매핑
  id: string;              // deckId 매핑
  title: string;           // deckTitle 매핑
  creator: string;         // ownerName 매핑
  wordCount: number;       // totalWordCount 매핑
  deckType?: string;       // deckType 매핑
  createdAt?: string;      // createDate 매핑

  // UI 전용 계산된 필드들
  status: 'learning' | 'completed' | 'not-started';
  progress: {
    current: number;
    total: number;
  };
  score?: number;
  isCompany?: boolean;     // deckType === 'COMPANY' 여부
  isPrivate?: boolean;     // deckType === 'PRIVATE' 여부
  completionCriteria?: number; // deckReqStudyCount 매핑
}
