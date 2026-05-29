import { BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  useMyVocabulary,
  VocabularyCard,
  VocabularyDetailModal,
} from '@/features/vocabulary';
import { useAuthStore } from '@/features/auth';
import { PageHeader } from '@/shared/ui/page-header';
import { PageErrorState, PageLoadingState } from '@/shared/ui/page-state';

export function MyVocabularyPage() {
  const navigate = useNavigate();
  const currentUserName = useAuthStore((state) => state.userInfo?.name);
  const {
    vocabularies,
    selectedVocabulary: selectedVocab,
    selectVocabulary: handleClick,
    clearSelectedVocabulary: handleCloseModal,
    isLoading,
    error,
  } = useMyVocabulary({ currentUserName });

  const handleGoToAllVocab = () => {
    navigate('/app/vocabulary/all');
  };

  if (isLoading) {
    return <PageLoadingState message="단어장을 불러오는 중..." />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-start mb-4">
        <PageHeader title="나의 단어장" icon={<BookOpen />} />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleGoToAllVocab}
            className="flex items-center gap-1 text-p-black hover:text-p-gray-5 text-sm font-medium bg-p-gray-3 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors cursor-pointer"
          >
            편집하기
          </button>
        </div>
      </div>
      <p className="text-p-gray-6 font-medium mb-12">공부할 단어장을 선택하세요.</p>

      {vocabularies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-10 ">
          {vocabularies.map((vocab) => (
            <VocabularyCard key={vocab.id} data={vocab} onClick={handleClick} />
          ))}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center text-gray-400 gap-4 py-16">
          <p className="text-lg font-medium text-gray-500">단어장 구독하러 가기</p>
          <button
            type="button"
            onClick={handleGoToAllVocab}
            className="px-6 py-3 bg-p-blue-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
          >
            전체 단어장 보기
          </button>
        </div>
      )}

      {selectedVocab && (
        <VocabularyDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
