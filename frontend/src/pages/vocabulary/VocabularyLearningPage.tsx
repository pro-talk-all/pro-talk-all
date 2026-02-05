import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { VocabularyLearningCard } from "@features/vocabulary/components/VocabularyLearningCard.tsx";
import { BackButton } from "@/shared/ui/back-button";
import { PrevButton } from "@/shared/ui/prev-button";
import { NextButton } from "@/shared/ui/next-button";
import { ProgressBar } from "@/shared/ui/progress-bar";
import { wordApi } from "@/features/vocabulary/api/wordApi";
import type { WordSearchResponseDto } from "@/features/vocabulary/api/vocabularyApi";
import type { StudyWordResponseDto } from "@/features/vocabulary/api/wordApi";
import { learningStatisticsApi } from "@/features/learningRecord/api/learningStatisticsApi";

export interface WordItem {
  id: number;
  word: string;
  meaning: string;
  example?: string;
}

export function VocabularyLearningPage() {

  const location = useLocation();
  const navigate = useNavigate();

  const { vocabId, deckId, vocabTitle } = location.state || {};

  const [words, setWords] = useState<WordItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // 학습 시간 측정 및 로그 기록
  const startTimeRef = useRef<number>(Date.now());
  const hasLoggedRef = useRef<boolean>(false);


  useEffect(() => {
    const fetchLearningWords = async () => {
      if (!vocabId) {
        alert("잘못된 접근입니다.");
        navigate('/app/vocabulary');
        return;
      }

      try {
        setIsLoading(true);
        const data = await wordApi.getStudyWords(vocabId);

        const mappedWords = data.words.map((w: StudyWordResponseDto) => ({
          id: w.wordId,
          word: w.wordTerm,
          meaning: w.wordDescription,
          example: w.wordExampleSentence, // 예시 문장 연결
        }));

        setWords(mappedWords);
      } catch (err) {
        console.error("학습 단어 로드 실패:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLearningWords();
  }, [vocabId, navigate]);

  //학습 완료 여부 확인
  const isFinished = currentIndex >= words.length;

  // 학습 완료 시 로그 기록
  useEffect(() => {
    if (isFinished && !hasLoggedRef.current && vocabId && words.length > 0) {
      const endTime = Date.now();
      const duration = Math.round((endTime - startTimeRef.current) / 1000); // 초 단위

      learningStatisticsApi.logDeckStudy(vocabId, duration)
        .then(() => console.log(`Studied deck ${vocabId} for ${duration} seconds`))
        .catch(err => console.error("Failed to log study:", err));

      hasLoggedRef.current = true;
    }
  }, [isFinished, vocabId, words.length]);


  const progress = isFinished ? 100 : ((currentIndex + 1) / words.length) * 100;

  //네비게이션 핸들러
  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex < words.length) {
      setCurrentIndex(prev => prev + 1);
    }
  };


  const handleGoToTest = () => {
    navigate(`/app/vocabulary/test`, {
      state: { deckId, vocabTitle }
    });
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* 페이지 타이틀 */}
      <div className="flex items-start gap-3 mb-8">
        <BackButton onClick={() => navigate('/app/vocabulary')} />
        <h1 className="text-2xl font-black text-gray-900 font-nexon">단어 학습</h1>
      </div>



      {/* 메인 학습 영역 */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto flex items-center gap-8">
          {/* 이전 버튼 */}
          <PrevButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
          />

          {/* 단어 카드 */}
          <div className="flex-1 flex justify-center">
            <VocabularyLearningCard
              wordData={words[currentIndex >= words.length ? words.length - 1 : currentIndex]}
              isFinished={isFinished}
              onGoToTest={handleGoToTest}
            />
          </div>

          {/* 다음 버튼 */}
          <NextButton
            onClick={handleNext}
            disabled={currentIndex === words.length}
          />
        </div>



      </div>

      {/* 진행도 */}
      <div className="max-w-sm mx-auto w-full mt-12 space-y-3">

        <ProgressBar current={currentIndex + 1} total={words.length} isFinished={isFinished} />

      </div>
    </div>
  );

};
