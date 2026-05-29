import { useAuthStore } from "@/features/auth";
import {
  VOCABULARY_CATEGORY_OPTIONS,
  useVocabularyList,
  VocabularyEditModal,
  VocabularyListCard,
  VocabularyListDetailModal,
} from "@/features/vocabulary";
import { useNavigate } from "react-router-dom";
import { BackButton } from "@/shared/ui/back-button";
import { CreateButton } from "@/shared/ui/create-button";
import { PageErrorState, PageLoadingState } from "@/shared/ui/page-state";
import { SearchInput } from "@/shared/ui/search-input";
import { SegmentedFilter } from "@/shared/ui/segmented-filter";

export function VocabularyListPage() {
  const navigate = useNavigate();
  const currentUserName = useAuthStore((state) => state.userInfo?.name);
  const companyId = useAuthStore((state) => state.userInfo?.company?.companyId);
  const {
    searchTerm,
    setSearchTerm,
    filteredVocabularies,
    selectedCategory,
    setSelectedCategory,
    selectedVocabulary: selectedVocab,
    selectVocabulary: handleClick,
    clearSelectedVocabulary: handleCloseModal,
    isDeckSubscribed,
    handleSubscribe,
    handleUnsubscribe,
    isEditModalOpen,
    handleGoCreate,
    handleCloseEditModal,
    isLoading,
    error,
  } = useVocabularyList({ currentUserName });

  const handleGoBack = () => {
    navigate('/app/vocabulary');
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
          <div className="flex items-center gap-3">
              <BackButton onClick={handleGoBack} />
            <h1 className="text-2xl font-bold text-gray-900 font-nexon">전체 단어장</h1>
          </div>

          <div className="flex flex-col items-end gap-3">
              <div className="flex gap-3">
                <SearchInput
                  placeholder="단어장 제목 검색"
                  value={searchTerm}
                  onValueChange={setSearchTerm}
                />
                <CreateButton onClick={handleGoCreate} />
              </div>
          
          
          </div>
        </div>
        
        <div className="flex justify-between mb-12">
            <p className="text-p-gray-6 font-medium mb-1">나의 단어장에 새로운 단어장을 추가해보세요</p>
            {companyId && (
              <SegmentedFilter
                value={selectedCategory}
                options={VOCABULARY_CATEGORY_OPTIONS}
                clearValue="ALL"
                onValueChange={setSelectedCategory}
              />
            )}
          </div>
      

      {filteredVocabularies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-10">
          {filteredVocabularies.map((vocab) => (
            <VocabularyListCard
              key={vocab.id}
              data={vocab}
              onClick={handleClick}
              isSubscribed={isDeckSubscribed(vocab.id)}
              onSubscribe={() => handleSubscribe(vocab.id)}
              onUnsubscribe={() => handleUnsubscribe(vocab.id)}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
          <p className="text-lg font-medium">검색 결과가 없습니다.</p>
          <p className="text-sm">다른 키워드로 검색해 보세요</p>
        </div>
      )}

      {selectedVocab && (
        <VocabularyListDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
          isSubscribed={isDeckSubscribed(selectedVocab.id)}
          onSubscribe={() => handleSubscribe(selectedVocab.id)}
          onUnsubscribe={() => handleUnsubscribe(selectedVocab.id)}
        />
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode="create"
          onClose={handleCloseEditModal}
          onSuccess={() => {
            handleCloseEditModal();
            navigate('/app/vocabulary');
          }}
        />
      )}
    </div>
  );
}
