import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// ============================================
// Type Definitions
// ============================================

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

export interface MyDeckCreateRequestDto {
    deckId: string; // UUID
}

export interface DeckDetailResponseDto {
    deckId: string;
    deckTitle: string;
    words: WordSearchResponseDto[];
}

// ============================================
// API Functions
// ============================================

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

    // Get deck detail
    getDeckDetail: async (deckId: string) => {
        const response = await axiosInstance.get<ResponseDto<DeckDetailResponseDto>>(`/vocab/decks/${deckId}`);
        return response.data.data;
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

    // Search words (with optional keyword filter)
    searchWords: async (keyword?: string) => {
        const response = await axiosInstance.get<ResponseDto<WordSearchListResponseDto>>('/vocab/words', {
            params: keyword ? { keyword } : undefined,
        });
        return response.data.data ?? { words: [] };
    },
};
