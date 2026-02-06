// 메인 레이아웃 컴포넌트 - Fixed syntax error
import { SidebarUser } from './SidebarUser';
import { Header } from './Header';

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import { useChatStore } from '@/features/chat/model/useChatStore';
import { FloatingScreenShare } from '@/features/chat/ui/FloatingScreenShare';
import { FloatingChat } from '@/features/chat/ui/FloatingChat';
import { SidebarCompanyAdmin } from './SidebarCompanyAdmin';
import { learningStatisticsApi } from '@/features/learningRecord/api/learningStatisticsApi';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
interface MainLayoutProps {
    userName: string;
    progress: number;
    onLogout?: () => void;
}



export const MainLayout = ({
    userName: propUserName,
    progress,
}: MainLayoutProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    // Auth Store
    const userInfo = useAuthStore((state) => state.userInfo);
    const isLoading = useAuthStore((state) => state.isLoading);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const logout = useAuthStore((state) => state.logout);

    // Chat Store
    const connect = useChatStore((state) => state.connect);
    const disconnect = useChatStore((state) => state.disconnect);

    // Manner Temperature State
    const [mannerTemperature, setMannerTemperature] = useState<number>(progress || 36.5);

    // Auto-connect chat when authenticated
    useEffect(() => {
        if (isAuthenticated) {
            connect();
        } else {
            disconnect();
        }
    }, [isAuthenticated, connect, disconnect]);

    // Fetch Learning Statistics for Manner Temperature
    useEffect(() => {
        const fetchMannerTemperature = async () => {
            if (!userInfo?.userId) return;

            try {
                const stats = await learningStatisticsApi.getLearningStatistics(userInfo.userId);
                if (stats) {
                    const avgScore = (
                        stats.scoreComprehension +
                        stats.scoreAccuracy +
                        stats.scoreEtiquette +
                        stats.scoreExpression +
                        stats.scoreClarity
                    ) / 5;
                    setMannerTemperature(Math.round(avgScore));
                }
            } catch (error) {
                console.error("Failed to fetch learning statistics for manner temperature:", error);
            }
        };

        if (isAuthenticated) {
            fetchMannerTemperature();
        }
    }, [userInfo?.userId, isAuthenticated]);

    // URL을 기반으로 현재 페이지 추출
    const getCurrentPage = (pathname: string) => {
        if (pathname.startsWith('/app/simulation')) return 'simulation';
        if (pathname.startsWith('/app/vocabulary')) return 'vocabulary';
        if (pathname.startsWith('/app/history')) return 'history';
        if (pathname.startsWith('/app/mypage')) return 'mypage';
        if (pathname.startsWith('/app/chat') || pathname.startsWith('/app/admin/chat')) return 'chat';
        if (pathname.startsWith('/app/dashboard')) return 'dashboard';
        if (pathname.startsWith('/app/employee')) return 'employee';
        if (pathname.startsWith('/app/company-vocabulary')) return 'company-vocabulary';
        if (pathname.startsWith('/app/setting')) return 'setting';
        return 'simulation';
    };

    const currentPage = getCurrentPage(location.pathname);

    /*
    useEffect(() => {
        const fetchUserInfo = async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) return;

            try {
                const response = await api.get('/users/', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUserInfo(response.data);
            } catch (error) {
                console.error("Failed to fetch user info", error);
            }
        };

        fetchUserInfo();
    }, []);
    */

    const handleNavigate = (page: string) => {
        if (page === 'chat' && userInfo?.role === 'SERVICEADMIN') {
            navigate('/app/admin/chat');
        } else if (page === 'mypage') {
            navigate('/app/mypage');
        } else {
            navigate(`/app/${page}`);
        }
    }

    const isAdmin = userInfo?.role === 'SERVICEADMIN' || userInfo?.role === 'COMPANYADMIN';
    const showAdminSidebar = isAdmin || location.pathname.includes('dashboard') || location.pathname.includes('admin') || location.pathname.includes('company') || location.pathname.includes('employee');

    // Sidebar open state for mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    if (isLoading) {
        return <div className="h-screen w-screen flex items-center justify-center bg-[#f3f4f6]">
            <LoadingSpinner size="lg" />
        </div>;
    }

    return (
        <div className="h-screen w-screen flex flex-col bg-[#f3f4f6] overflow-hidden">
            {/* 헤더 */}
            <Header />

            <div className="flex flex-1 overflow-hidden mt-14">
                {/* 모바일 햄버거 버튼 */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden fixed top-[72px] left-4 z-40 p-2 rounded-lg bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                    aria-label="메뉴 열기"
                >
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                {/* 모바일 오버레이 (사이드바 열렸을 때) */}
                {isSidebarOpen && (
                    <div
                        className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                {/* 사이드바 - 반응형 */}
                <div className={`
                    fixed lg:static inset-y-0 left-0 z-50
                    transform transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                    p-2.5 pt-5 pb-5 lg:pt-5
                    mt-14 lg:mt-0
                `}>
                    {/* 모바일에서 닫기 버튼 - 사이드바 카드 안쪽 */}
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="lg:hidden absolute top-8 right-5 p-2 rounded-full hover:bg-gray-200 transition-colors z-50"
                        aria-label="메뉴 닫기"
                    >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {/* 역할에 따라 사이드바 전환 */}
                    {showAdminSidebar ? (
                        <SidebarCompanyAdmin
                            userName={userInfo?.name || propUserName}
                            currentPage={currentPage}
                            onNavigate={(page) => {
                                setIsSidebarOpen(false);
                                if (page === 'chat') navigate('/app/admin/chat');
                                else navigate(`/app/${page}`);
                            }}
                            onLogout={logout}
                        />
                    ) : (
                        <SidebarUser
                            userName={userInfo?.name || propUserName}
                            temperature={userInfo?.mannerTemp}
                            currentPage={currentPage}
                            onNavigate={(page) => {
                                setIsSidebarOpen(false);
                                handleNavigate(page);
                            }}
                            onLogout={logout}
                        />
                    )}
                </div>

                {/* 메인 콘텐츠 */}
                <main className="flex-1 p-2.5 pt-5 pr-5 pl-5 lg:pl-2.5 w-full pb-5">
                    <div className="relative mx-auto h-full bg-[#EFEFEF] rounded-2xl border border-1 border-[#D9D9D9] overflow-hidden">
                        <div className=" pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#EFEFEF] to-transparent z-10" />
                        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#EFEFEF] to-transparent z-10" />

                        <div className="h-full overflow-y-auto px-5 pt-6 pb-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>

            {/* Floating Screen Share PiP */}
            <FloatingScreenShare />

            {/* Floating Chat for Persistence */}
            <FloatingChat />
        </div>
    );
};
