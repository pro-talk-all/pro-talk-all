import { useNavigate } from 'react-router-dom';
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { MessageSquare, Shield, Users, ArrowRight } from 'lucide-react';

export default function HomePage() {
    const isLoggedIn = useAuthStore((state) => state.isAuthenticated);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white font-sans selection:bg-blue-100 dark:bg-gray-900 overflow-x-hidden">

            {/* Hero Section */}
            <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-30">
                     <div className="w-96 h-96 rounded-full bg-blue-400 blur-3xl filter opacity-20 animate-pulse"></div>
                </div>
                <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 opacity-30">
                     <div className="w-96 h-96 rounded-full bg-indigo-400 blur-3xl filter opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs font-semibold mb-6 border border-blue-100 dark:border-blue-800">
                        🚀 The Future of Communication
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8 leading-tight">
                        Connect Seamlessly,<br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">
                            Perform Better.
                        </span>
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
                        실시간 채팅부터 업무 관리까지, 모든 것을 하나의 플랫폼에서 경험하세요.<br className="hidden md:block"/>
                        더 효율적인 협업을 위한 완벽한 솔루션을 제공합니다.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        {isLoggedIn ? (
                            <button
                                onClick={() => navigate('/app')}
                                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all shadow-xl shadow-blue-600/30 hover:scale-105 flex items-center justify-center gap-2"
                            >
                                대시보드 바로가기 <ArrowRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate('/signup')}
                                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all shadow-xl shadow-blue-600/30 hover:scale-105 flex items-center justify-center gap-2"
                            >
                                지금 시작하기 <ArrowRight className="w-5 h-5" />
                            </button>
                        )}
                        <button className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold rounded-2xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all hover:scale-105">
                            기능 더 알아보기
                        </button>
                    </div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-24 bg-gray-50 dark:bg-gray-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Feature 1 */}
                        <div className="group p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <MessageSquare className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">실시간 채팅</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                                WebSocket 기반의 끊김 없는 실시간 대화.<br/>
                                1:1 상담부터 그룹 채팅까지 완벽하게 지원합니다.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="group p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                             <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Shield className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">안전한 보안</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                                엔터프라이즈급 보안 시스템 적용.<br/>
                                모든 대화 내용과  데이터는 안전하게 보호됩니다.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="group p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                             <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Users className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">효율적 관리</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                                관리자용 대시보드를 통한 통합 관리.<br/>
                                사용자 편의성을 최우선으로 고려한 UI/UX.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

             {/* Footer */}
             <footer className="bg-white dark:bg-gray-900 py-12 border-t border-gray-100 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-gray-400 dark:text-gray-500 mb-4">&copy; 2024 SSAFY Project. All rights reserved.</p>
                    <div className="flex justify-center gap-6">
                        <span className="text-gray-400 hover:text-gray-600 cursor-pointer text-sm">이용약관</span>
                        <span className="text-gray-400 hover:text-gray-600 cursor-pointer text-sm">개인정보처리방침</span>
                        <span className="text-gray-400 hover:text-gray-600 cursor-pointer text-sm">문의하기</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
