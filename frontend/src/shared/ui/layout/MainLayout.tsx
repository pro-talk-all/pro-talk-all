import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from 'lucide-react';

import { useAuthStore } from '@/features/auth';
import { FloatingChat, FloatingScreenShare, useChatStore } from '@/features/chat';
import { useMannerTemperature } from '@/features/learningRecord';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';
import { Header } from './Header';
import { SidebarCompanyAdmin } from './SidebarCompanyAdmin';
import { SidebarUser } from './SidebarUser';

const FALLBACK_USER_NAME = '홍길동';
const FALLBACK_MANNER_TEMPERATURE = 41;
const ADMIN_ROUTE_HINTS = ['dashboard', 'admin', 'company', 'employee'];

function resolveCurrentPage(pathname: string) {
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
}

export const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const userInfo = useAuthStore((state) => state.userInfo);
  const isLoading = useAuthStore((state) => state.isLoading);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const connect = useChatStore((state) => state.connect);
  const disconnect = useChatStore((state) => state.disconnect);

  const mannerTemperature = useMannerTemperature({
    userId: userInfo?.userId,
    isEnabled: isAuthenticated,
    fallbackTemperature: userInfo?.mannerTemp ?? FALLBACK_MANNER_TEMPERATURE,
  });

  useEffect(() => {
    if (isAuthenticated) {
      connect();
    } else {
      disconnect();
    }
  }, [isAuthenticated, connect, disconnect]);

  const navigateToPage = (page: string, forceAdminChat = false) => {
    if (page === 'chat' && (forceAdminChat || userInfo?.role === 'SERVICEADMIN')) {
      navigate('/app/admin/chat');
      return;
    }

    if (page === 'mypage') {
      navigate('/app/mypage');
      return;
    }

    navigate(`/app/${page}`);
  };

  const currentPage = resolveCurrentPage(location.pathname);
  const isAdmin = userInfo?.role === 'SERVICEADMIN' || userInfo?.role === 'COMPANYADMIN';
  const isAdminRoute = ADMIN_ROUTE_HINTS.some((routeHint) => location.pathname.includes(routeHint));
  const showAdminSidebar = isAdmin || isAdminRoute;
  const userName = userInfo?.name || FALLBACK_USER_NAME;

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#f3f4f6]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-[#f3f4f6] overflow-hidden">
      <Header />

      <div className="flex flex-1 overflow-hidden mt-14">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden fixed top-[72px] left-4 z-40 p-2 rounded-lg bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
          aria-label="메뉴 열기"
        >
          <Menu className="h-6 w-6 text-gray-600" />
        </button>

        {isSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <div className={`
          fixed lg:static inset-y-0 left-0 z-50
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          p-2.5 pt-5 pb-5 lg:pt-5
          mt-14 lg:mt-0
        `}>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden absolute top-8 right-5 p-2 rounded-full hover:bg-gray-200 transition-colors z-50"
            aria-label="메뉴 닫기"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>

          {showAdminSidebar ? (
            <SidebarCompanyAdmin
              userName={userName}
              currentPage={currentPage}
              onNavigate={(page) => {
                setIsSidebarOpen(false);
                navigateToPage(page, true);
              }}
              onLogout={logout}
            />
          ) : (
            <SidebarUser
              userName={userName}
              temperature={mannerTemperature}
              currentPage={currentPage}
              onNavigate={(page) => {
                setIsSidebarOpen(false);
                navigateToPage(page);
              }}
              onLogout={logout}
            />
          )}
        </div>

        <main className="flex-1 p-2.5 pt-5 pr-5 pl-5 lg:pl-2.5 w-full pb-5">
          <div className="relative mx-auto h-full bg-[#EFEFEF] rounded-2xl border border-[#D9D9D9] overflow-hidden">
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#EFEFEF] to-transparent z-10" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#EFEFEF] to-transparent z-10" />

            <div className="h-full overflow-y-auto px-5 pt-6 pb-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
              <Outlet />
            </div>
          </div>
        </main>
      </div>

      <FloatingScreenShare />
      <FloatingChat />
    </div>
  );
};
