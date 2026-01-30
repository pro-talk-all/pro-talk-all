import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export const SimulationResult = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-8 relative">
            <div className="mb-6">
                <button
                    onClick={() => navigate('/app/simulation')}
                    className="flex items-center gap-1 px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm bg-white dark:bg-gray-800"
                >
                    <ChevronLeft className="w-4 h-4" />
                    목록으로
                </button>
            </div>
            <section className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
                <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-4">
                        <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">보낸사람</span>
                        <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                            김싸피 &lt;ssafy333@ssafy.com&gt;
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="w-16 text-sm font-bold text-gray-800 dark:text-gray-200">받는사람</span>
                        <div className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm text-gray-700 dark:text-gray-300">
                            홍길동
                        </div>
                    </div>
                    <div className="pl-20 text-sm text-gray-400 dark:text-gray-500">
                        2026년 1월 26일 (월) 오후 11:00
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p className="mb-6 font-medium">메일 이렇게 쓰시면 다음달 월급은 실업급여입니다.</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Lorem ipsum dolor sit amet, consectetur adipisci tempor incidunt ut labore et dolore magna aliqua veniam, quis nostrund exercitation ullamcorpor s commodo consequat. Duis autem vel eum irrure esse molestiae consequat, vel illum dolore eu fugi et iusto odio dignissim qui blandit praesent luptat exceptur sint occaecat cupiditat non provident, deserunt mollit anim id est laborum et dolor fuga distinct.
                    </p>
                </div>
            </section>
            <section>
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">AI 분석 리포트</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">홍길동 님의 매너점수는</p>
                        <div className="text-5xl font-extrabold text-black dark:text-white">48점</div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-center">
                        <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-4">총평</p>
                        <p className="text-xl font-bold text-black dark:text-white">
                            잘하고 있어요! 다음엔 100점 받을 수 있을 거에요!
                        </p>
                    </div>
                </div>
                <div className="space-y-4">
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-2">AI 피드백</p>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                            제목에 말머리/프로젝트 명을 넣으면 가독성이 높아집니다.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                            내용이 너무 장황합니다. 간결하게 두괄식으로 표현할 수록 상사가 이해하기 좋습니다.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                            마무리 인사가 빠져 있습니다.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};