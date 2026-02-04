import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import type { SimulationResponseDto } from '@/features/simulation/api/simulationApi';

export const SimulationResult = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const result = location.state?.result as SimulationResponseDto | undefined;

    if (!result) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4">
                <div className="text-red-600">결과 데이터를 찾을 수 없습니다.</div>
                <button
                    onClick={() => navigate('/app/simulation')}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                    목록으로 돌아가기
                </button>
            </div>
        );
    }

    // Format date
    const formattedDate = new Date(result.createdAt).toLocaleString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <div>
            <div className="mb-5">
                <button
                    onClick={() => navigate('/app/simulation')}
                    className="flex items-center gap-1 px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm bg-white dark:bg-gray-800"
                >
                    <ChevronLeft className="w-4 h-4" />
                    목록으로
                </button>
            </div>

            {/* AI Reply Section */}
            <section className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
                <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-4">
                        <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">보낸사람</span>
                        <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                            {result.senderName} &lt;{result.recipientEmail}&gt;
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">받는사람</span>
                        <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                            {result.recipient}
                        </div>
                    </div>
                    {result.userCc && (
                        <div className="flex items-center gap-4">
                            <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">참조</span>
                            <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                                {result.userCc}
                            </div>
                        </div>
                    )}
                    {result.userBcc && (
                        <div className="flex items-center gap-4">
                            <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">숨은참조</span>
                            <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                                {result.userBcc}
                            </div>
                        </div>
                    )}
                    {result.attachmentTitle && (
                        <div className="flex items-center gap-4">
                            <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">첨부파일</span>
                            <div className="bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-sm text-blue-700 flex items-center gap-1">
                                <span>📎</span> {result.attachmentTitle}
                            </div>
                        </div>
                    )}
                    <div className="pl-20 text-sm text-gray-400 dark:text-gray-500">
                        {formattedDate}
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p className="mb-6 font-medium">Re: {result.userSubject}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                        {result.content}
                    </p>
                </div>
            </section>

            {/* AI Analysis Section */}
            <section>
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">AI 분석 리포트</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">{result.recipient} 님의 매너점수는</p>
                        <div className="text-5xl font-extrabold text-black dark:text-white">{result.score}점</div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-4">총평</p>
                        <p className="text-xl font-bold text-black dark:text-white">
                            {result.score >= 80 ? '훌륭합니다! 매우 잘 작성하셨어요!' :
                                result.score >= 60 ? '잘하고 있어요! 조금만 더 노력하면 완벽해요!' :
                                    '아직 개선할 점이 많아요. 피드백을 참고해주세요!'}
                        </p>
                    </div>
                </div>

                {/* AI Feedback List */}
                {result.improvementList && result.improvementList.length > 0 && (
                    <div className="space-y-4">
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">AI 피드백</p>
                        {result.improvementList.map((feedback, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                                <p className="text-lg font-bold text-gray-900 dark:text-white">
                                    {feedback}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};
