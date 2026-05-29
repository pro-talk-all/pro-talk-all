import type {
  TestItemDto,
  VocabTestRequestDto,
  VocabTestSubmitResponseDto,
} from '../types/vocabularyTest.types';

export type VocabTestSubmitResult = VocabTestSubmitResponseDto;
export type VocabTestUserAnswers = Record<number, number>;

export const buildVocabTestSubmitRequest = (
  questions: TestItemDto[],
  userAnswers: VocabTestUserAnswers
): VocabTestRequestDto => ({
  correctCount: questions.filter((question, index) => (
    userAnswers[index] === question.correctAnswer
  )).length,
  totalCount: questions.length,
  userAnswers: questions.map((question, index) => ({
    testQuestionId: question.testQuestionId,
    userAnswer: userAnswers[index] ?? 0,
  })),
});

export const calculateVocabTestScore = ({
  correctCount,
  totalCount,
}: Pick<VocabTestSubmitResponseDto, 'correctCount' | 'totalCount'>) => (
  totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0
);

export const getVocabTestFeedback = (score: number) => {
  if (score === 100) return '완벽합니다! 모든 단어를 마스터하셨네요.';
  if (score >= 80) return '대단해요! 거의 다 왔습니다.';
  if (score >= 60) return '잘하고 있어요! 조금만 더 복습해볼까요?';

  return '기초부터 차근차근 시작해요';
};
