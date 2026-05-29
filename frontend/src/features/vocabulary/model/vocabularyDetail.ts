import {
  isPrivateDeckType,
  isSharedDeckType,
  type DeckType,
  type Vocabulary,
} from '../types/vocabulary.types';

export const resolveDeckType = (vocab: Vocabulary): DeckType | undefined => (
  vocab.deckType ?? (vocab.isPrivate ? 'PRIVATE' : (vocab.isCompany ? 'SHARED' : undefined))
);

export const canEditVocabulary = (
  vocab: Vocabulary,
  deckType: DeckType | undefined,
  userRole: string | undefined,
  currentUserName: string | undefined
) => {
  const isPrivateByOwner =
    Boolean(currentUserName) &&
    vocab.creator === currentUserName &&
    !isSharedDeckType(deckType) &&
    deckType !== 'OFFICIAL';

  if (userRole === 'USER') {
    return isPrivateDeckType(deckType) || isPrivateByOwner;
  }

  if (userRole === 'COMPANYADMIN') {
    return isSharedDeckType(deckType);
  }

  return true;
};
