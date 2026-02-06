import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useLocation, useNavigate } from "react-router-dom";
import { vocabTestApi, type TestItemDto, type VocabTestRequestDto } from "@/features/vocabulary/api/vocabTestApi";
import { BackButton } from "@/shared/ui/back-button";
import { PrevButton } from "@/shared/ui/prev-button";
import { NextButton } from "@/shared/ui/next-button";
import { ProgressBar } from "@/shared/ui/progress-bar";

export function VocabularyTestPage() {

  const navigate = useNavigate();
  const location = useLocation();

  const deckId = location.state?.deckId;
  const vocabTitle = location.state?.vocabTitle

  const [questions, setQuestions] = useState<TestItemDto[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 사용자가 선택한 정답들을 저장하는 state (index: 문제번호, value: 선택한 optionId)
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      if (!deckId) {
        alert("단어장 정보가 없습니다.");
        navigate('/app/vocabulary');
        return;
      }
      try {
        setIsLoading(true);
        const data = await vocabTestApi.getTestQuestions(deckId);
        setQuestions(data.items || []);
      } catch (err) {
        console.error("테스트 로드 실패:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, [deckId, navigate]);

  const currentQuestion = questions[currentIndex];
  const isFinished = questions.length > 0 && currentIndex >= questions.length;

  const progress = isFinished ? 100 : ((currentIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    const hasAnswer = userAnswers[currentIndex] !== undefined;
    if (!hasAnswer) {
      toast.error("답을 선택해주세요.");
      return;
    }
    if (currentIndex < questions.length) setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  }

  const handleSelectOption = (choiceNum: number) => {
    setUserAnswers(prev => ({ ...prev, [currentIndex]: choiceNum }));
  };

  const handleGoToResult = async () => {
    // 1. 채점 로직
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctAnswer) correctCount++;
    });

    const submitData: VocabTestRequestDto = {
      correctCount: questions.filter((q, idx) => userAnswers[idx] === q.correctAnswer).length,
      totalCount: questions.length,
      userAnswers: questions.map((q, idx) => ({
        testQuestionId: q.testQuestionId,
        userAnswer: userAnswers[idx] ?? 0
      }))
    };

    try {
      setIsLoading(true);
      // 2. 백엔드 제출
      const serverResult = await vocabTestApi.submitTestResult(deckId, submitData);

      // 3. 결과 페이지로 이동
      navigate("/app/vocabulary/test-result", {
        state: {
          serverResult,
          vocabTitle,
          deckId // 다시 하기 기능을 위해 전달
        }
      });
    } catch (err) {
      console.error("결과 제출 실패:", err);
      alert("결과 저장 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <div className="h-full flex items-center justify-center">로딩 중...</div>;
  if (questions.length === 0) return <div className="h-full flex items-center justify-center">문제가 없습니다.</div>;

  if (isFinished) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="bg-white p-10 rounded-3xl text-center max-w-sm w-full shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-4">테스트 종료</h2>
          <p className="text-gray-500 mb-8">모든 문제를 풀었습니다.<br />결과를 확인해보세요!</p>
          <button
            onClick={handleGoToResult}
            className="w-full py-4 bg-p-blue-primary text-white rounded-2xl font-bold hover:bg-p-blue-primary transition-all"
          >
            결과 확인하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col relative">

      {/* 헤더 영역 */}

      <div className="flex items-center gap-3 mb-4">
        <BackButton onClick={() => navigate('/app/vocabulary')} />
        <h1 className="text-2xl font-black text-gray-900 font-nexon">단어 테스트</h1>
      </div>
      <p className="text-gray-500 font-medium">{vocabTitle}</p>


      {/* 문제 영역 */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-7xl flex items-center gap-8">

          {/* 이전 버튼 */}
          <PrevButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
          />

          {/* 문제 + 보기 */}
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* 문제 카드 */}
            <div className="bg-white px-10 py-12 rounded-2xl shadow-sm border border-gray-100 text-center relative overflow-hidden">
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-p-blue-primary font-black text-xs uppercase tracking-widest rounded-full mb-6">
                Question {currentIndex + 1}
              </span>
              <h2 className="text-xl text-gray-400 font-medium mb-4 leading-relaxed">
                {currentQuestion.testQuestion}
              </h2>
              <p className="text-4xl sm:text-2xl font-black text-gray-900 leading-tight">
                {currentQuestion.testQuestionContent}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.choices.map((choice) => {
                const isSelected = userAnswers[currentIndex] === choice.testChoiceNum;
                return (
                  <button
                    key={choice.testChoiceNum}
                    onClick={() => handleSelectOption(choice.testChoiceNum)}
                    className={`
                      group relative flex items-center p-5 rounded-2xl border-2 transition-all duration-200 text-left shadow-sm
                      ${isSelected
                        ? "border-p-blue-primary bg-blue-50"
                        : "border-white bg-white hover:border-blue-200"
                      }
                    `}
                  >
                    {/* 번호 인디케이터 */}
                    <span className={`
                      flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm mr-4 transition-colors
                      ${isSelected ? "bg-p-blue-primary text-white" : "bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-p-blue-primary"}
                    `}>
                      {choice.testChoiceNum}
                    </span>

                    <span className={`text-lg font-bold leading-snug transition-colors ${isSelected ? "text-p-blue-primary" : "text-gray-700"}`}>
                      {choice.testChoiceContent}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 다음 버튼 */}
          {!isFinished && (
            <NextButton onClick={handleNext} />
          )}

        </div>
      </div>


      {/* 4. 하단 네비게이션 & 진행도 (학습 페이지와 동일 구조) */}
      <div className="mt-auto pt-12">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full relative h-16">

          <ProgressBar current={currentIndex + 1} total={questions.length} isFinished={isFinished} />

        </div>
      </div>

    </div>
  );
};
