import axiosInstance from '@/shared/api/axiosInstance';
import type { ResponseDto } from '@/shared/types/response.types';

// 타입 정의

export interface VocabTestResponseDto {
  totalCount: number;
  items: TestItemDto[];
}

export interface TestItemDto {
  testQuestionId: number;
  testQuestion: string;
  testQuestionContent: string;
  correctAnswer: number;
  choices: ChoiceDto[];
}

export interface ChoiceDto {
  testChoiceNum: number;
  testChoiceContent: string;
}

export interface VocabTestRequestDto {
  correctCount: number;
  totalCount: number;
  userAnswers: Array<{
    testQuestionId: number;   // Long → number (JS에서는 문제없음)
    userAnswer: number;
  }>;
}

export interface WrongVocabDto {
  word: string;
  meaning: string;
}

export interface VocabTestSubmitResponseDto {
  submissionId?: number;
  totalCount: number;
  correctCount: number;
  pass: boolean;
  wrongVocabList?: WrongVocabDto[];
  wrongVocabs?: WrongVocabDto[];
}

// API

export const vocabTestApi = {
  // 단어 테스트 전체 조회
  getTestQuestions: async (deckId: string) => {
    const response = await axiosInstance.get<ResponseDto<VocabTestResponseDto>>(
      `/vocab/decks/${deckId}/test`
    );
    return response.data.data;
  },

  // 단어 테스트 제출
  submitTestResult: async (deckId: string, result: VocabTestRequestDto): Promise<VocabTestSubmitResponseDto> => {
    const response = await axiosInstance.post<ResponseDto<VocabTestSubmitResponseDto>>(
      `/vocab/decks/${deckId}/test`,
      result
    );
    return response.data.data; // 백엔드에서 준 채점 결과 반환
  }
};
