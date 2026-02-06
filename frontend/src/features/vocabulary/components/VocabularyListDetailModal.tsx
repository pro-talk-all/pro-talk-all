import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useState, useEffect } from "react";
import { wordApi } from "@/features/vocabulary/api/wordApi";
import { vocabularyApi, type WordSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";

interface VocabularyListDetailModalProps {
  vocab: Vocabulary;
  onClose: () => void;
  isSubscribed: boolean;
  onSubscribe: () => void;
  onUnsubscribe: () => void;
  onEdit?: () => void;
}

export function VocabularyListDetailModal({
                                            vocab,
                                            onClose,
                                            isSubscribed,
                                            onSubscribe,
                                            onUnsubscribe,
                                            onEdit,
                                          }: VocabularyListDetailModalProps) {
  const [words, setWords] = useState<WordSearchResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchWords = async () => {
      try {
        setIsLoading(true);
        // 구독한 단어장: 학습용 단어(subscriptionId 기준)
        if (isSubscribed && vocab.subId) {
          const data = await wordApi.getStudyWords(vocab.subId);
          setWords((data?.words as unknown as WordSearchResponseDto[]) || []);
          return;
        }

        // 구독 전/전체 목록 상세: deckId로 단어 목록 조회
        const deckWords = await vocabularyApi.getDeckWords(vocab.id);
        setWords(deckWords);
      } catch (err) {
        console.error("Failed to fetch word list:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchWords();
  }, [vocab.subId, vocab.id, isSubscribed]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleActionButtonClick = () => {
    if (onEdit) {
      onEdit();
      return;
    }
    if (isSubscribed) {
      onUnsubscribe();
    } else {
      onSubscribe();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[80vh]">

        {/* 헤더 */}
        <div className="p-6 pb-4 border-b border-gray-100 flex-none z-10">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900 line-clamp-1">
                {vocab.title}
              </h2>

              {/* 수정하기 버튼 (역할에 따른 노출을 위해 현재는 주석 처리) */}
              {/* <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              */}
            </div>

            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-500">
              Created by <span className="font-medium text-gray-700">{vocab.creator}</span>
            </span>
            <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 text-xs font-semibold rounded-md">
              {vocab.wordCount || words.length} 단어
            </span>
            {vocab.isCompany && vocab.completionCriteria !== undefined && (
              <span className="bg-blue-50 text-p-blue-primary px-2.5 py-0.5 text-xs font-semibold rounded-md border border-blue-100">
                필수 학습 {vocab.completionCriteria}
              </span>
            )}
          </div>
        </div>

        {/* 본문 (단어 리스트) */}
        <div className="flex-1 overflow-y-auto p-6 bg-white min-h-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ? (
            <div className="flex justify-center items-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="space-y-3">
              {words.map((item) => (
                <div key={item.wordId} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="font-bold text-gray-800 text-lg">{item.wordTerm}</span>
                  <span className="text-gray-600 text-sm font-medium">{item.wordDescription}</span>
                </div>
              ))}
              {words.length === 0 && (
                <div className="text-center text-gray-500 py-10">단어가 없습니다.</div>
              )}
            </div>
          )}
        </div>

        {/* 푸터 (추가/제거 버튼) */}
        <div className="p-6 bg-gray-50">
          <button
            onClick={handleActionButtonClick}
            className={`w-full py-4 rounded-xl font-bold transition-all shadow-md ${
              onEdit
                ? "bg-p-blue-primary text-white hover:bg-p-blue-primary"
                : isSubscribed
                  ? "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  : "bg-p-blue-primary text-white hover:bg-p-blue-primary0"
            }`}
          >
            {onEdit ? "수정하기" : (isSubscribed ? "구독취소" : "구독하기")}
          </button>
        </div>
      </div>
    </div>
  );
}

