import { axiosInstance } from '@/shared/api/axiosInstance';
import { responseData, responseDataOr } from '@/shared/api/response';
import type { ResponseDto } from '@/shared/types/response.types';
import type {
    AdminDeckUpdateRequestDto,
    DeckCreateRequestDto,
    DeckCreateResponseDto,
    DeckEditResponseDto,
    DeckSearchListResponseDto,
    DeckUpdateRequestDto,
    WordSearchListResponseDto,
} from '../types/vocabulary.types';

const EMPTY_DECK_LIST: DeckSearchListResponseDto = { decks: [] };
const EMPTY_WORD_LIST: WordSearchListResponseDto = { words: [] };

const getDeckList = async (url: string) => {
    const response = await axiosInstance.get<ResponseDto<DeckSearchListResponseDto>>(url);
    return responseDataOr(response, EMPTY_DECK_LIST);
};

const getWords = async (url: string, params?: { keyword?: string }) => {
    const response = await axiosInstance.get<ResponseDto<WordSearchListResponseDto>>(url, {
        params,
    });
    return responseDataOr(response, EMPTY_WORD_LIST).words;
};

export const vocabularyApi = {
    getAvailableDecks: () => getDeckList('/vocab/decks'),

    getMyDecks: () => getDeckList('/vocab/my/decks'),

    getAdminDecks: () => getDeckList('/vocab/admin/decks'),

    getDeckWords: (deckId: string) => getWords(`/vocab/decks/${deckId}`),

    subscribeDeck: async (deckId: string) => {
        const response = await axiosInstance.post<ResponseDto<string>>('/vocab/my/decks', {
            deckId,
        });
        return responseData(response);
    },

    unsubscribeDeck: async (deckId: string) => {
        await axiosInstance.delete(`/vocab/my/decks/${deckId}`);
    },

    searchWords: (keyword?: string) => getWords('/vocab/words', keyword ? { keyword } : undefined),

    createDeck: async (data: DeckCreateRequestDto) => {
        const response = await axiosInstance.post<ResponseDto<DeckCreateResponseDto>>(
            '/vocab/decks',
            data
        );
        return responseData(response);
    },

    getDeckEditInfo: async (subscriptionId: string) => {
        const response = await axiosInstance.get<ResponseDto<DeckEditResponseDto>>(
            `/vocab/my/decks/${subscriptionId}/words/edit`
        );
        return responseData(response);
    },

    getAdminDeckEditInfo: async (deckId: string) => {
        const response = await axiosInstance.get<ResponseDto<DeckEditResponseDto>>(
            `/vocab/admin/decks/${deckId}/edit`
        );
        return responseData(response);
    },

    updateDeckWords: async (subscriptionId: string, data: DeckUpdateRequestDto) => {
        await axiosInstance.put<ResponseDto<void>>(
            `/vocab/my/decks/${subscriptionId}/words`,
            data
        );
    },

    updateAdminDeck: async (deckId: string, data: AdminDeckUpdateRequestDto) => {
        await axiosInstance.put<ResponseDto<void>>(
            `/vocab/admin/decks/${deckId}`,
            data
        );
    },

    syncMyDeck: async (subscriptionId: string) => {
        await axiosInstance.post<ResponseDto<void>>(
            `/vocab/my/decks/${subscriptionId}/sync`
        );
    },

};
