import { clamp } from '@/shared/lib/number';
import type { StudyWordResponseDto } from '../types/vocabulary.types';

export interface VocabularyLearningWord {
  id: number;
  word: string;
  meaning: string;
  example?: string;
}

export const mapStudyWordToLearningWord = (
  word: StudyWordResponseDto
): VocabularyLearningWord => ({
  id: word.wordId,
  word: word.wordTerm,
  meaning: word.wordDescription,
  example: word.wordExampleSentence,
});

export const mapStudyWordsToLearningWords = (words: StudyWordResponseDto[]) =>
  words.map(mapStudyWordToLearningWord);

export const isVocabularyLearningFinished = (currentIndex: number, totalCount: number) =>
  currentIndex >= totalCount;

export const getCurrentVocabularyLearningWord = (
  words: VocabularyLearningWord[],
  currentIndex: number
) => words[clamp(currentIndex, 0, Math.max(words.length - 1, 0))];
