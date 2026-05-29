import { isSharedDeckType, type Vocabulary } from '../types/vocabulary.types';

export type VocabularyCategory = 'ALL' | 'COMPANY' | 'GENERAL';

export const VOCABULARY_CATEGORY_OPTIONS: Array<{ value: VocabularyCategory; label: string }> = [
  { value: 'COMPANY', label: '기업' },
  { value: 'GENERAL', label: '일반' },
  { value: 'ALL', label: '전체' },
];

export const filterVocabulariesByCategory = (
  vocabularies: Vocabulary[],
  category: VocabularyCategory
) => {
  if (category === 'ALL') return vocabularies;
  if (category === 'COMPANY') {
    return vocabularies.filter((vocabulary) => isSharedDeckType(vocabulary.deckType));
  }

  return vocabularies.filter((vocabulary) => !isSharedDeckType(vocabulary.deckType));
};
