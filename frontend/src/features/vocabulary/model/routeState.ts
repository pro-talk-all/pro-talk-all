import {
  getRouteStateNumber,
  getRouteStateRecord,
  getRouteStateString,
  isRouteStateRecord,
} from '@/shared/lib/route-state';
import type {
  VocabTestSubmitResponseDto,
  WrongVocabDto,
} from '../types/vocabularyTest.types';

export interface VocabularyDeckRouteState {
  vocabId?: string;
  deckId?: string;
  vocabTitle?: string;
}

export interface VocabularyTestResultRouteState {
  serverResult: VocabTestSubmitResponseDto;
  deckId?: string;
  vocabTitle?: string;
}

export const getVocabularyDeckRouteState = (state: unknown): VocabularyDeckRouteState => ({
  vocabId: getRouteStateString(state, 'vocabId'),
  deckId: getRouteStateString(state, 'deckId'),
  vocabTitle: getRouteStateString(state, 'vocabTitle'),
});

const isWrongVocab = (value: unknown): value is WrongVocabDto => (
  isRouteStateRecord(value) &&
  typeof value.word === 'string' &&
  typeof value.meaning === 'string'
);

const getVocabTestSubmitResult = (state: unknown): VocabTestSubmitResponseDto | undefined => {
  const totalCount = getRouteStateNumber(state, 'totalCount');
  const correctCount = getRouteStateNumber(state, 'correctCount');
  const wrongVocabs = isRouteStateRecord(state) ? state.wrongVocabs : undefined;

  if (
    totalCount === undefined ||
    correctCount === undefined ||
    !Array.isArray(wrongVocabs) ||
    !wrongVocabs.every(isWrongVocab)
  ) {
    return undefined;
  }

  return {
    totalCount,
    correctCount,
    wrongVocabs,
  };
};

export const getVocabularyTestResultRouteState = (
  state: unknown
): VocabularyTestResultRouteState | undefined => {
  const serverResult = getVocabTestSubmitResult(getRouteStateRecord(state, 'serverResult'));
  if (!serverResult) return undefined;

  return {
    serverResult,
    deckId: getRouteStateString(state, 'deckId'),
    vocabTitle: getRouteStateString(state, 'vocabTitle'),
  };
};
