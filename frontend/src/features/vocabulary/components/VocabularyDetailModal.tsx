import type {Vocabulary} from "@features/vocabulary/types/vocabulary.types.ts";
import {useNavigate} from "react-router-dom";

// 모달 임시 //

interface  VocabularyDetailModalProps {
  vocab: Vocabulary;
  onClose: () => void;
}

export function VocabularyDetailModal({ vocab, onClose }: VocabularyDetailModalProps) {
  const navigate = useNavigate();
  //배경 클릭 시 모달 종료//
  const handleBackdropClick = (e: React.MouseEvent) => {
    if(e.target === e.currentTarget) {
      onClose();
    }
  }

  //테스트페이지 경로로 이동
  const handleGoToTest = () => {
    navigate(`/app/test`, { state: {vocabId: vocab.id}});
    onClose();
  }

  //학습페이지 경로로 이동
  const handleGoToLearning = () => {
    navigate(`/app/learning`, { state: {vocabId: vocab.id} });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* 모달 헤더 */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{vocab.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 모달 본문 */}
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">제작자</p>
              <p className="font-medium">{vocab.creator}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">상태</p>
              <p className="font-medium">
                {vocab.status === 'learning' ? '학습 중' : '학습 완료'}
              </p>
            </div>
            {vocab.status === 'completed' && (
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-blue-700 text-sm font-semibold mb-1">최종 점수</p>
                <p className="text-3xl font-black text-blue-900">{vocab.score}점</p>
              </div>
            )}
          </div>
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
            className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors cursor-pointer"
          >
            테스트하기
          </button>
        </div>
      </div>
    </div>
  );

};


