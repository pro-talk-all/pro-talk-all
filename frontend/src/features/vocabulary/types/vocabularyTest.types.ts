export interface TestQuestion {
  id: number;
  questionTitle: string;
  content: string;
  options: {
    id: number;
    text: string;
  }[];
  correctOptionId: number; //정답 ID
}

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
    testQuestionId: number;
    userAnswer: number;
  }>;
}

export interface WrongVocabDto {
  word: string;
  meaning: string;
}

export interface VocabTestSubmitResponseDto {
  totalCount: number;
  correctCount: number;
  wrongVocabs: WrongVocabDto[];
}
