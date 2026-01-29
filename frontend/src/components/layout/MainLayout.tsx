// 메인 레이아웃 컴포넌트
import { Sidebar } from './Sidebar';
import { Header } from './Header';

import { Outlet, useNavigate, useLocation } from "react-router-dom";


interface MainLayoutProps {
    userName: string;
    progress: number;
    onLogout: () => void;
}

export const MainLayout = ({
    userName,
    progress,
    onLogout
}: MainLayoutProps) => {

    const navigate = useNavigate();
    const location = useLocation();

    // URL을 기반으로 현재 페이지 추출 (현재 활성화된 메뉴 표시 위해서)
    const currentPage = location.pathname.split('/').pop() || 'simulation';

    const handleNavigate = (page: string) => {
      navigate(`/app/${page}`);
    }

    return (
        <div className="h-screen w-screen flex flex-col bg-[#f3f4f6] overflow-hidden">
            {/* 헤더 */}
            <Header />

            <div className="flex flex-1 overflow-hidden mt-14">
                {/* 사이드바 - 왼쪽 고정 */}
                <div className="flex-shrink-0 p-2.5 pt-5 pb-5 bg-[#F9F9F9]">
                    <Sidebar
                        userName={userName}
                        temperature={progress}
                        currentPage={currentPage}
                        onNavigate={handleNavigate}
                        onLogout={onLogout}
                    />
                </div>

                {/* 메인 콘텐츠 */}
                <main className="flex-1 overflow-y-auto bg-[#F9F9F9] p-2.5 pt-5 pr-5 pb-5 w-full">
                    <div className="mx-auto h-full bg-[#efefef] rounded-2xl border border-1 border-[#D9D9D9] ">
                      {/* Outlet 사용해서 하위 Route를 렌더링 */}
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};
