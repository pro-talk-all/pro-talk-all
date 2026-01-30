import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const MailSimulation = () => {
    const navigate = useNavigate();

    return (
        <div className="flex-1 h-full bg-white dark:bg-gray-900 relative overflow-y-auto">
            <div className="absolute top-0 right-0 p-6 z-10">
                <button className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-4 py-1.5 rounded-full text-sm font-medium shadow-sm hover:shadow text-gray-700 dark:text-gray-200 transition">
                    일반 회원
                </button>
            </div>
            <div className="max-w-4xl mx-auto py-8 px-6 pb-24">
                <div className="mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        목록으로
                    </button>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-xs font-bold px-2 py-1 rounded">직장 상사</span>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white">업무 보고 이메일 보내기</h2>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-lg p-6 shadow-sm border border-gray-100 dark:border-gray-600">
                        <div className="mb-6">
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">제시 상황</h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                프로젝트 마감 기한 연장을 요청하는 정중한 메일을 작성해 보세요.<br />
                                사유와 구체적인 새로운 기한이 포함되어야 합니다.
                            </p>
                        </div>
                        <hr className="border-gray-100 dark:border-gray-600 mb-6" />
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">요구사항</h3>
                            <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1">
                                <li>받는 사람 : 김싸피 부장 (ssafy333@ssafy.com)</li>
                                <li>참조 : 박싸피 부장 (ssafy222@ssafy.com)</li>
                                <li>첨부 파일 : 프로젝트 제안서</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 relative">
                    <div className="space-y-4 px-2 mb-6">
                        <div className="grid grid-cols-[100px_1fr] items-center">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">받는 사람</label>
                            <input className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-0 px-0 py-1 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 outline-none" type="email" />
                        </div>
                        <div className="grid grid-cols-[100px_1fr] items-center">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">참조</label>
                            <input className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-0 px-0 py-1 text-sm text-gray-800 dark:text-gray-100 outline-none" type="text" />
                        </div>
                        <div className="grid grid-cols-[100px_1fr] items-center">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">숨은 참조</label>
                            <input className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-0 px-0 py-1 text-sm text-gray-800 dark:text-gray-100 outline-none" type="text" />
                        </div>
                        <div className="grid grid-cols-[100px_1fr] items-center pt-2">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">제목</label>
                            <input className="w-full bg-transparent border-b border-gray-400 dark:border-gray-500 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-0 px-0 py-1 text-sm text-gray-800 dark:text-gray-100 outline-none" type="text" />
                        </div>
                        <div className="grid grid-cols-[100px_1fr] items-center pt-2 pb-2">
                            <label className="font-bold text-gray-800 dark:text-gray-200 text-sm">첨부 파일</label>
                            <div className="w-full border-b border-gray-400 dark:border-gray-500 py-1 flex items-center">
                                <button className="text-xs bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded px-2 py-0.5 hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors dark:text-gray-200">파일 선택</button>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-card-dark rounded-lg p-4 shadow-inner min-h-[300px]">
                        <textarea className="w-full h-full min-h-[280px] bg-transparent border-0 focus:ring-0 resize-none text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 leading-relaxed outline-none" placeholder="메일 내용을 작성해 주세요"></textarea>
                    </div>
                </div>
                <div className="flex justify-end mt-6 pb-6">
                    <button
                        onClick={() => navigate('/app/simulation/loading')}
                        className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-8 py-2 rounded-lg font-bold shadow-sm transition-colors border border-gray-300 dark:border-gray-600"
                    >
                        보내기
                    </button>
                </div>
            </div>
        </div>
    );
};