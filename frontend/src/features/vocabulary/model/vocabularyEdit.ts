import { vocabularyApi } from '../api/vocabularyApi';
import type { WordSearchResponseDto } from '../types/vocabulary.types';

export type VocabularyEditMode = 'create' | 'edit' | 'admin-edit';

interface LoadVocabularyEditOptions {
  mode: VocabularyEditMode;
  subscriptionId?: string;
  deckId?: string;
}

interface SaveVocabularyEditOptions extends LoadVocabularyEditOptions {
  deckTitle: string;
  words: WordSearchResponseDto[];
  deckReqStudyCount?: number;
  showRequiredCount?: boolean;
}

interface VocabularyEditValidationOptions {
  deckTitle: string;
  wordCount: number;
  deckReqStudyCount?: number;
  showRequiredCount?: boolean;
}

export interface VocabularyEditInitialData {
  deckTitle: string;
  words: WordSearchResponseDto[];
  deckReqStudyCount?: number;
}

const getWordIds = (words: WordSearchResponseDto[]) => words.map((word) => word.wordId);

export const getAvailableSearchResults = (
  searchResults: WordSearchResponseDto[],
  selectedWords: WordSearchResponseDto[]
) => (
  searchResults.filter(
    (result) => !selectedWords.some((selectedWord) => selectedWord.wordId === result.wordId)
  )
);

export const getVocabularyEditValidationMessage = ({
  deckTitle,
  wordCount,
  deckReqStudyCount,
  showRequiredCount,
}: VocabularyEditValidationOptions) => {
  if (!deckTitle.trim()) return '단어장 제목을 입력해주세요.';

  if (wordCount === 0) return '최소 1개 이상의 단어를 추가해주세요.';

  if (!showRequiredCount) return null;

  if (deckReqStudyCount === undefined || Number.isNaN(deckReqStudyCount)) {
    return '필수 학습 단어 수를 입력해주세요.';
  }

  if (deckReqStudyCount < 1) return '필수 학습 단어 수는 1 이상이어야 합니다.';

  if (deckReqStudyCount > wordCount) {
    return '필수 학습 단어 수는 단어 개수보다 클 수 없습니다.';
  }

  return null;
};

export const loadVocabularyEditInitialData = async ({
  mode,
  subscriptionId,
  deckId,
}: LoadVocabularyEditOptions): Promise<VocabularyEditInitialData | null> => {
  if (mode === 'edit' && subscriptionId) {
    const data = await vocabularyApi.getDeckEditInfo(subscriptionId);
    return {
      deckTitle: data.deckTitle,
      words: data.inDeck,
    };
  }

  if (mode === 'admin-edit' && deckId) {
    const data = await vocabularyApi.getAdminDeckEditInfo(deckId);
    return {
      deckTitle: data.deckTitle,
      words: data.inDeck,
      deckReqStudyCount: data.deckReqStudyCount,
    };
  }

  return null;
};

export const searchVocabularyWords = async (searchTerm: string) => {
  try {
    return await vocabularyApi.searchWords(searchTerm);
  } catch {
    return [];
  }
};

export const saveVocabularyEdit = async ({
  mode,
  subscriptionId,
  deckId,
  deckTitle,
  words,
  deckReqStudyCount,
  showRequiredCount,
}: SaveVocabularyEditOptions) => {
  const wordIds = getWordIds(words);

  if (mode === 'create') {
    const createRes = await vocabularyApi.createDeck({
      deckTitle,
      wordIds,
      ...(showRequiredCount ? { deckReqStudyCount } : {}),
    });

    if (createRes?.deckId) {
      await vocabularyApi.subscribeDeck(createRes.deckId);
      return '단어장이 생성되고 나의 단어장에 추가되었습니다.';
    }

    return '단어장이 생성되었습니다.';
  }

  if (mode === 'edit') {
    if (!subscriptionId) return null;

    await vocabularyApi.updateDeckWords(subscriptionId, {
      deckTitle,
      wordIds,
    });
    return '단어장이 수정되었습니다.';
  }

  if (!deckId) return null;

  await vocabularyApi.updateAdminDeck(deckId, {
    deckTitle,
    wordIds,
    deckReqStudyCount,
  });
  return '단어장이 수정되었습니다.';
};
