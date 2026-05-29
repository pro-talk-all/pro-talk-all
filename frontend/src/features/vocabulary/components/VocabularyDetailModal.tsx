import type { Vocabulary } from '../types/vocabulary.types';
import { useNavigate } from 'react-router-dom';
import { useState, type MouseEvent } from 'react';
import { canEditVocabulary, resolveDeckType } from '../model/vocabularyDetail';
import { useVocabularyWords } from '../model/useVocabularyWords';
import { VocabularyEditModal } from './VocabularyEditModal';
import { VocabularyDetailActions, VocabularyDetailHeader } from './VocabularyDetailModalSections';
import { VocabularyWordList } from './VocabularyWordList';
import { useAuthStore } from '@/features/auth';

interface VocabularyDetailModalProps {
  vocab: Vocabulary;
  onClose: () => void;
  onUpdated?: () => void;
}

export function VocabularyDetailModal({ vocab, onClose, onUpdated }: VocabularyDetailModalProps) {
  const navigate = useNavigate();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const {
    words,
    isLoading,
    error,
    refetchWords,
  } = useVocabularyWords({
    subscriptionId: vocab.subId,
    preferSubscriptionWords: true,
  });
  const userInfo = useAuthStore((state) => state.userInfo);
  const userRole = userInfo?.role;
  const currentUserName = userInfo?.name;
  const deckType = resolveDeckType(vocab);
  const canEdit = canEditVocabulary(vocab, deckType, userRole, currentUserName);

  const handleBackdropClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget && !isEditOpen) {
      onClose();
    }
  };

  const handleCloseEdit = () => {
    setIsEditOpen(false);
  };

  const handleEditSuccess = () => {
    refetchWords();
    onUpdated?.();
  };

  const handleGoToTest = () => {
    navigate('/app/vocabulary/test', {
      state: {
        deckId: vocab.id,
        vocabTitle: vocab.title,
      },
    });
    onClose();
  };

  const handleGoToLearning = () => {
    navigate('/app/vocabulary/learning', {
      state: {
        vocabId: vocab.subId,
        deckId: vocab.id,
        vocabTitle: vocab.title,
      },
    });
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        onClick={handleBackdropClick}
      >
        <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">
          <VocabularyDetailHeader
            vocab={vocab}
            wordCount={words.length}
            canEdit={canEdit}
            onEdit={() => setIsEditOpen(true)}
            onClose={onClose}
          />

          <div className="flex-1 overflow-y-auto p-6 bg-white min-h-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <VocabularyWordList
              words={words}
              isLoading={isLoading}
              error={error}
              itemClassName="hover:border-blue-100 transition-colors"
            />
          </div>

          <VocabularyDetailActions
            onLearning={handleGoToLearning}
            onTest={handleGoToTest}
          />
        </div>
      </div>

      {isEditOpen && canEdit && (
        <VocabularyEditModal
          mode="edit"
          subscriptionId={vocab.subId}
          onClose={handleCloseEdit}
          onSuccess={handleEditSuccess}
        />
      )}
    </>
  );
}
