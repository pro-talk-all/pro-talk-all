import type {
  DeckSearchListResponseDto,
  DeckSearchResponseDto,
  Vocabulary,
} from '../types/vocabulary.types';
import { isPrivateDeckType, isSharedDeckType } from '../types/vocabulary.types';
import { compareDateDesc } from '@/shared/lib/date';

interface MapDeckToVocabularyOptions {
  currentUserName?: string;
  isSubscribed?: boolean;
  useMyWordCount?: boolean;
}

export const mapDeckToVocabulary = (
  deck: DeckSearchResponseDto,
  {
    currentUserName,
    isSubscribed = true,
    useMyWordCount = isSubscribed,
  }: MapDeckToVocabularyOptions = {}
): Vocabulary => {
  const current = deck.correctCount || 0;
  const total = useMyWordCount ? (deck.myWordCount ?? deck.totalWordCount) : deck.totalWordCount;
  const score = deck.passed && total > 0 ? Math.round((current / total) * 100) : undefined;

  return {
    subId: deck.subscriptionId,
    id: deck.deckId,
    title: deck.deckTitle,
    creator: isPrivateDeckType(deck.deckType) ? (currentUserName || deck.ownerName) : deck.ownerName,
    wordCount: total,
    deckType: deck.deckType,
    createdAt: deck.createDate,
    status: isSubscribed ? (deck.passed ? 'completed' : 'learning') : 'not-started',
    progress: { current, total },
    score,
    isCompany: isSharedDeckType(deck.deckType),
    isPrivate: isPrivateDeckType(deck.deckType),
    completionCriteria: deck.deckReqStudyCount,
  };
};

export const sortVocabulariesByCreatedAtDesc = (vocabularies: Vocabulary[]) =>
  [...vocabularies].sort((left, right) => compareDateDesc(left.createdAt, right.createdAt));

export const mapAdminDecksToVocabularies = (response: DeckSearchListResponseDto) => (
  sortVocabulariesByCreatedAtDesc(
    response.decks.map((deck) => mapDeckToVocabulary(deck, { useMyWordCount: false }))
  )
);

export const filterVocabulariesByTitle = (vocabularies: Vocabulary[], searchTerm: string) => {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  if (!normalizedSearchTerm) return vocabularies;

  return vocabularies.filter((vocabulary) =>
    vocabulary.title.toLowerCase().includes(normalizedSearchTerm)
  );
};
