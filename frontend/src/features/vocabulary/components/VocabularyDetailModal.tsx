import type { Vocabulary } from "@features/vocabulary/types/vocabulary.types.ts";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { VocabularyEditModal } from "@features/vocabulary/components/VocabularyEditModal.tsx";
import { vocabularyApi, type WordSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";

import { wordApi } from "@/features/vocabulary/api/wordApi";
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { useAuthStore } from "@/features/auth/model/useAuthStore";

// 모달 임시 //

interface VocabularyDetailModalProps {
  vocab: Vocabulary;
  onClose: () => void;
  onUpdated?: () => void; // 단어장 메타/구성이 변경되었을 때 상위에서 목록 리로드용
}

export function VocabularyDetailModal({ vocab, onClose, onUpdated }: VocabularyDetailModalProps) {
  const navigate = useNavigate();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [words, setWords] = useState<WordSearchResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const userInfo = useAuthStore((state) => state.userInfo);
  const userRole = userInfo?.role;
  const currentUserName = userInfo?.name;
  const deckType = vocab.deckType ?? (vocab.isPrivate ? 'PRIVATE' : (vocab.isCompany ? 'SHARED' : undefined));
  const isPrivateByOwner =
    Boolean(currentUserName) &&
    vocab.creator === currentUserName &&
    deckType !== 'SHARED' &&
    deckType !== 'OFFICIAL';
  const canEdit =
    userRole === 'USER'
      ? deckType === 'PRIVATE' || isPrivateByOwner
      : userRole === 'COMPANYADMIN'
        ? deckType === 'SHARED'
        : true;

  // 단어 목록 불러오는 함수
  const fetchWords = async () => {
    if (!vocab.subId) return;
    try {
      setIsLoading(true);
      const data = await wordApi.getStudyWords(vocab.subId);
      setWords(data?.words || []);
    } catch (err) {
      console.error("Failed to fetch deck detail:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWords();
  }, [vocab.subId]);

  //배경 클릭 시 모달 종료//
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !isEditOpen) {
      onClose();
    }
  }

  // 수정하기 모달로 이동
  const handleOpenEdit = () => {
    setIsEditOpen(true);
  }

  // 수정하기 모달 닫기
  const handleCloseEdit = () => {
    setIsEditOpen(false);
  }

  // 수정사항 저장 핸들러 -> 추후 백엔드와 통신
  const handleSaveEdit = () => {
    // TODO : 백엔드 통신 구현
    // setIsEditOpen(false);
  }


  //테스트페이지 경로로 이동
  const handleGoToTest = () => {
    navigate(`/app/vocabulary/test`, {
      state: {
        deckId: vocab.id,
        vocabTitle: vocab.title
      }
    });
    onClose();
  }

  //학습페이지 경로로 이동
  const handleGoToLearning = () => {
    navigate(`/app/vocabulary/learning`, {
      state: {
        vocabId: vocab.subId,      // 학습 API용 (subscriptionId)
        deckId: vocab.id,          // 테스트 API용 (deckId)
        vocabTitle: vocab.title     // 화면 표시용 타이틀
      }
    });
    onClose();
  }

  return (
    <>
      {/* 투명도 배경 */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        onClick={handleBackdropClick}
      >
        {/* 모달 컨테이너: 최대 높이 화면의 85%, felx-col로 내부 영역 분리 */}
        <div
          className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200
          flex flex-col max-h-[80vh]"
        >

          {/* 모달 헤더 (고정 영역) */}
          <div className="p-6 pb-4 border-b border-gray-100 flex-none z-10">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                {/* 단어장 이름 */}
                <h2 className="text-2xl font-bold text-gray-900 line-clamp-1">
                  {vocab.title}
                </h2>

                {/* 수정하기 버튼 */}
                {canEdit && (
                <button
                  onClick={handleOpenEdit}
                  className="p-1.5 text-gray-400 hover: text-p-blue-primary hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                  title="단어장 수정"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                )}
              </div>

              {/* 닫기 버튼 */}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* 제작자 및 단어 수 정보 */}
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">
                Created by <span className="font-medium text-gray-700">{vocab.creator}</span>
              </span>
              <span className="bg-gray-100 text-gray-600 px-2.5 py-0.5 text-xs font-semibold">
                {words.length} 단어
              </span>
              {vocab.isCompany && vocab.completionCriteria !== undefined && (
                <span className="bg-blue-50 text-p-blue-primary px-2.5 py-0.5 text-xs font-semibold rounded-md border border-blue-100">
                  수료 기준 {vocab.completionCriteria}
                </span>
              )}
            </div>
          </div>

          {/* 모달 본문 - 단어 리스트 영역 (스크롤 가능) */}
          <div className="flex-1 overflow-y-auto p-6 bg-white min-h-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <LoadingSpinner size="md" />
              </div>
            ) : (
              <div className="space-y-3">
                {words.map((item) => (
                  <div
                    key={item.wordId}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-blue-100 transition-colors"
                  >
                    {/* 단어 */}
                    <span className="font-bold text-gray-800 text-lg">{item.wordTerm}</span>
                    {/* 뜻 */}
                    <span className="text-gray-600 text-sm font-medium">{item.wordDescription}</span>
                  </div>
                ))}
                {words.length === 0 && (
                  <div className="text-center text-gray-500 py-10">
                    단어가 없습니다.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 모달 푸터 */}
          <div className="p-6 bg-gray-50 flex gap-3">
            <button
              onClick={handleGoToLearning}
              className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-colors cursor-pointer"
            >
              학습하기
            </button>
            <button
              onClick={handleGoToTest}
              className="flex-1 py-3 bg-p-blue-primary text-white rounded-xl font-bold hover:bg-p-blue-primary transition-colors cursor-pointer"
            >
              테스트하기
            </button>
          </div>
        </div>
      </div>

      {/* 수정 모달 조건부 렌더링 */}
      {isEditOpen && canEdit && (
          <VocabularyEditModal
            mode="edit"
            subscriptionId={vocab.subId}
            onClose={handleCloseEdit}
            onSuccess={() => {
              // 단어 구성 및 제목이 변경되었을 수 있으므로
              // 단어 리스트와 상위 카드 목록을 모두 새로고침
              fetchWords();
              onUpdated?.();
            }}
          />
      )}

    </>

  );

};
