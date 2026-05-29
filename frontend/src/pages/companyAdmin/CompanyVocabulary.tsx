import { BookOpen } from "lucide-react";
import {
  CompanyVocabularyListCard,
  useCompanyVocabulary,
  VocabularyEditModal,
  VocabularyListDetailModal,
} from "@/features/vocabulary";
import { CreateButton } from "@/shared/ui/create-button";
import { PageHeader } from "@/shared/ui/page-header";
import { PageErrorState, PageLoadingState } from "@/shared/ui/page-state";
import { SearchInput } from "@/shared/ui/search-input";

export function CompanyVocabulary() {
  const {
    searchTerm,
    setSearchTerm,
    filteredVocabularies,
    selectedVocabulary: selectedVocab,
    selectVocabulary: handleClick,
    clearSelectedVocabulary: handleCloseModal,
    editingDeckId,
    isEditModalOpen,
    handleEdit,
    handleGoCreate,
    handleCloseEditModal,
    fetchDecks,
    isLoading,
    error,
  } = useCompanyVocabulary();

  if (isLoading) {
    return <PageLoadingState message="단어장을 불러오는 중..." />;
  }

  if (error) {
    return <PageErrorState message={error} />;
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-start mb-8">
        <PageHeader title="기업단어장 관리" icon={<BookOpen />} />

        <div className="flex gap-3">
          <SearchInput
            placeholder="단어장 제목 검색"
            value={searchTerm}
            onValueChange={setSearchTerm}
          />

          <CreateButton onClick={handleGoCreate} />
        </div>
      </div>

      {filteredVocabularies.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 justify-start [grid-template-columns:repeat(auto-fit,240px)] pb-10">
          {filteredVocabularies.map((vocab) => (
            <CompanyVocabularyListCard
              key={vocab.id}
              data={vocab}
              onClick={handleClick}
              onEdit={handleEdit}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
          <p className="text-lg font-medium">검색 결과가 없습니다.</p>
          <p className="text-sm">다른 키워드로 검색해 보세요.</p>
        </div>
      )}

      {selectedVocab && (
        <VocabularyListDetailModal
          vocab={selectedVocab}
          onClose={handleCloseModal}
          isSubscribed={false}
          onSubscribe={() => {}}
          onUnsubscribe={() => {}}
          onEdit={() => {
            handleCloseModal();
            handleEdit(selectedVocab.id);
          }}
        />
      )}

      {isEditModalOpen && (
        <VocabularyEditModal
          mode={editingDeckId ? "admin-edit" : "create"}
          deckId={editingDeckId ?? undefined}
          showRequiredCount
          onClose={handleCloseEditModal}
          onSuccess={async () => {
            await fetchDecks();
          }}
        />
      )}
    </div>
  );
}
