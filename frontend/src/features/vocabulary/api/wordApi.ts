import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// 타입 정의
export interface WordSearchResponseDto {
  wordId: number;
  wordTerm: string;
  wordDescription: string;
}

export interface StudyWordResponseDto {
  wordId: number;
  wordTerm: string;
  wordDescription: string;
  wordExampleSentence: string;
}

// export interface StudyWordListResponseDto {
//   subscriptionId: string;
//   deckTitle: string;
//   words: WordSearchResponseDto[];
// }

export interface StudyWordListResponseDto {
  words: StudyWordResponseDto[];
}

// API

export const wordApi = {

  getStudyWords: async (subscriptionId: string) => {
    const response = await axiosInstance.get<ResponseDto<StudyWordListResponseDto>> (
      `/vocab/my/decks/${subscriptionId}/words`
    );
    return response.data.data;
  }


}
