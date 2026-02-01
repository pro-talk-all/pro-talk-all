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

interface MainLayoutProps {
    userName: string;
    progress: number;
    onLogout: () => void;
}



export const MainLayout = ({
    userName: propUserName,
    progress,
    onLogout
}: MainLayoutProps) => {
    const navigate = useNavigate();
    const location = useLocation();

    // Auth Store
    const userInfo = useAuthStore((state) => state.userInfo);
    const isLoading = useAuthStore((state) => state.isLoading);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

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
    const currentPage = location.pathname.split('/').pop() || 'simulation';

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

    if (isLoading) {
        return <div className="h-screen w-screen flex items-center justify-center bg-[#f3f4f6]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>;
    }

    return (
        <div className="h-screen w-screen flex flex-col bg-[#f3f4f6] overflow-hidden">
            {/* 헤더 */}
            <Header />

            <div className="flex flex-1 overflow-hidden mt-14">
                {/* 사이드바 - 왼쪽 고정 */}
                <div className="p-2.5 pt-5 pb-5 ">
                  {/* 역할에 따라 사이드바 전환 */}
                  {showAdminSidebar ? (
                    <SidebarCompanyAdmin
                      userName={userInfo?.name || propUserName}
                      currentPage={currentPage}
                      onNavigate={(page) => {
                          if (page === 'chat') navigate('/app/admin/chat');
                          else navigate(`/app/${page}`);
                      }}
                      onLogout={onLogout}
                    />
                  ) : (
                    <SidebarUser
                        userName={userInfo?.name || propUserName}
                        temperature={mannerTemperature}
                        currentPage={currentPage}
                        onNavigate={handleNavigate}
                        onLogout={onLogout}
                    />
                  )}
                </div>

                {/* 메인 콘텐츠 */}
                <main className="flex-1 p-2.5 pt-5 pr-5 w-full">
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
