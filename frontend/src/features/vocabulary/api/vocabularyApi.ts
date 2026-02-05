import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// 타입 정의

export interface DeckSearchResponseDto {
  subscriptionId: string;
  deckId: string; // UUID
  deckTitle: string;
  deckType: string; // COMPANY, SERVICE, etc.
  ownerName: string; // Creator name
  deckReqStudyCount?: number; // Required study count for company
  correctCount?: number; // Test correct answers
  totalWordCount: number; // Total words in deck
  passed?: boolean; // Pass status
  createDate: string; // ISO datetime
  myWordCount: number;
}

export interface DeckSearchListResponseDto {
  decks: DeckSearchResponseDto[];
}

export interface WordSearchResponseDto {
  wordId: number; // Long in backend
  wordTerm: string; // Korean term
  wordDescription: string; // English description
}

export interface WordSearchListResponseDto {
  words: WordSearchResponseDto[];
}

export interface DeckEditResponseDto {
  deckTitle: string;
  deckType?: string;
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
  deckId: string; // UUID
}

export interface DeckCreateResponseDto {
  deckId: string;
  // other fields if necessary
}

// API

export const vocabularyApi = {
  // Get all available decks for learning
  getAvailableDecks: async () => {
    const response = await axiosInstance.get<ResponseDto<DeckSearchListResponseDto>>('/vocab/decks');
    return response.data.data ?? { decks: [] };
  },

  // Get user's subscribed decks
  getMyDecks: async () => {
    const response = await axiosInstance.get<ResponseDto<DeckSearchListResponseDto>>('/vocab/my/decks');
    return response.data.data ?? { decks: [] };
  },

  // Get admin decks (company/service admin)
  getAdminDecks: async () => {
    const response = await axiosInstance.get<ResponseDto<DeckSearchListResponseDto>>('/vocab/admin/decks');
    return response.data.data ?? { decks: [] };
  },

  // Get deck detail
  // (구독 여부와 무관하게) 단어장 단어 목록 조회
  getDeckWords: async (deckId: string) => {
    const response = await axiosInstance.get<ResponseDto<WordSearchListResponseDto>>(`/vocab/decks/${deckId}`);
    return response.data.data?.words ?? [];
  },

  // Subscribe to a deck
  subscribeDeck: async (deckId: string) => {
    const response = await axiosInstance.post<ResponseDto<string>>('/vocab/my/decks', {
      deckId,
    });
    return response.data.data;
  },

  // Unsubscribe from a deck
  unsubscribeDeck: async (deckId: string) => {
    await axiosInstance.delete(`/vocab/my/decks/${deckId}`);
  },

  // 단어 검색
  searchWords: async (keyword?: string) => {
    const response = await axiosInstance.get<ResponseDto<WordSearchListResponseDto>>('/vocab/words', {
      params: keyword ? { keyword } : undefined,
    });
    return response.data.data?.words ?? [];
  },

  // 단어장 생성
  createDeck: async (data: DeckCreateRequestDto) => {
    const response = await axiosInstance.post<ResponseDto<DeckCreateResponseDto>>('/vocab/decks', data);
    return response.data.data;
  },

  // 수정용 단어장 정보 조회
  getDeckEditInfo: async (subscriptionId: string) => {
    const response = await axiosInstance.get<ResponseDto<DeckEditResponseDto>>(
      `/vocab/my/decks/${subscriptionId}/words/edit`
    );
    return response.data.data;
  },

  // 관리자 수정용 단어장 정보 조회
  getAdminDeckEditInfo: async (deckId: string) => {
    const response = await axiosInstance.get<ResponseDto<DeckEditResponseDto>>(
      `/vocab/admin/decks/${deckId}/edit`
    );
    return response.data.data;
  },

  // 단어장 단어 목록 수정 (Diff 전송)
  updateDeckWords: async (subscriptionId: string, data: DeckUpdateRequestDto) => {
    const response = await axiosInstance.put<ResponseDto<void>>(
      `/vocab/my/decks/${subscriptionId}/words`,
      data
    );
    return response.data;
  },

  // 관리자 단어장 수정
  updateAdminDeck: async (deckId: string, data: AdminDeckUpdateRequestDto) => {
    const response = await axiosInstance.put<ResponseDto<void>>(
      `/vocab/admin/decks/${deckId}`,
      data
    );
    return response.data;
  },

  // 내 단어장 동기화
  syncMyDeck: async (subscriptionId: string) => {
    const response = await axiosInstance.post<ResponseDto<void>>(
      `/vocab/my/decks/${subscriptionId}/sync`
    );
    return response.data;
  },

};
