import { X } from 'lucide-react';
import {
    useVocabularyEdit,
    type VocabularyEditMode,
} from '../model/useVocabularyEdit';
import {
    SearchWordPanel,
    SelectedWordPanel,
    TransferIndicator,
    VocabularyEditFooter,
} from './VocabularyEditModalSections';

interface VocabularyEditModalProps {
    mode: VocabularyEditMode;
    subscriptionId?: string;
    deckId?: string;
    showRequiredCount?: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export function VocabularyEditModal({
    mode,
    subscriptionId,
    deckId,
    showRequiredCount,
    onClose,
    onSuccess,
}: VocabularyEditModalProps) {
    const {
        deckTitle,
        setDeckTitle,
        deckReqStudyCount,
        setDeckReqStudyCount,
        myWords,
        searchTerm,
        setSearchTerm,
        filteredSearchResults,
        isSearching,
        handleAddWord,
        handleRemoveWord,
        handleSave,
    } = useVocabularyEdit({ mode, subscriptionId, deckId, showRequiredCount, onClose, onSuccess });

    const isEditMode = mode === 'edit' || mode === 'admin-edit';
    const modalTitle = isEditMode ? '단어장 내용 수정' : '새 단어장 만들기';
    const submitLabel = isEditMode ? '수정 완료' : '단어장 생성';

    const handleRequiredCountChange = (value: string) => {
        setDeckReqStudyCount(value === '' ? undefined : Number(value));
    };

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={(event) => event.target === event.currentTarget && onClose()}
        >
            <div className="bg-gray-50 w-full max-w-[1000px] h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="px-6 py-4 bg-white border-b border-gray-100 flex justify-between items-center shrink-0">
                    <h2 className="text-lg font-bold text-gray-500">{modalTitle}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
                        aria-label="닫기"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="flex-1 min-h-0 flex flex-col p-6 gap-6">
                    <div className="shrink-0 px-2">
                        <input
                            type="text"
                            value={deckTitle}
                            onChange={(event) => setDeckTitle(event.target.value)}
                            placeholder="단어장 제목을 입력하세요"
                            className="w-full text-3xl font-black bg-transparent border-b-2 border-gray-200 py-2 focus:border-p-blue-primary focus:outline-none placeholder:text-gray-300 transition-colors text-gray-900"
                            autoFocus={mode === 'create'}
                        />
                    </div>

                    <div className="flex-1 min-h-0 grid grid-cols-[1fr_auto_1fr] gap-4">
                        <SearchWordPanel
                            searchTerm={searchTerm}
                            onSearchTermChange={setSearchTerm}
                            words={filteredSearchResults}
                            isSearching={isSearching}
                            onAddWord={handleAddWord}
                        />

                        <TransferIndicator />

                        <SelectedWordPanel
                            words={myWords}
                            onRemoveWord={handleRemoveWord}
                        />
                    </div>
                </div>

                <VocabularyEditFooter
                    showRequiredCount={showRequiredCount}
                    deckReqStudyCount={deckReqStudyCount}
                    wordCount={myWords.length}
                    submitLabel={submitLabel}
                    onRequiredCountChange={handleRequiredCountChange}
                    onClose={onClose}
                    onSave={handleSave}
                />
            </div>
        </div>
    );
}
