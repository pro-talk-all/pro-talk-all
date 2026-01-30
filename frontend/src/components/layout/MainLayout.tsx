// 메인 레이아웃 컴포넌트
import { SidebarUser } from './SidebarUser';
import { SidebarCompanyAdmin } from './SidebarCompanyAdmin'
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
                <div className="p-2.5 pt-5 pb-5 ">
                  {/* TODO 기업 관리자라면 SidebarCompanyAdmin을 띄워주도록 설정해야함 */}
                  {/* 지금은 임시로 주석으로 막고 바꿔서 테스트 */}

                  <SidebarUser
                        userName={userName}
                        temperature={progress}
                        currentPage={currentPage}
                        onNavigate={handleNavigate}
                        onLogout={onLogout}
                    />

                  {/*<SidebarCompanyAdmin*/}
                  {/*  userName={userName}*/}
                  {/*  currentPage={currentPage}*/}
                  {/*  onNavigate={handleNavigate}*/}
                  {/*  onLogout={onLogout}*/}
                  {/*/>*/}

                </div>

                {/* 메인 콘텐츠 */}
                {/* 콘텐츠 영역 마진 설정 */}
                <main className="flex-1 p-2.5 pt-5 pr-5 w-full">
                    {/* 콘텐츠 영역 공통 박스 스타일 설정 */}
                    <div className="relative mx-auto h-full bg-[#EFEFEF] rounded-2xl border border-1 border-[#D9D9D9] overflow-hidden">
                      {/* 상단 그라데이션 */}
                      <div className=" pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#EFEFEF] to-transparent z-10" />
                      {/* 하단 그라데이션 */}
                      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#EFEFEF] to-transparent z-10" />

                      {/* Outlet 사용해서 하위 Route를 렌더링 */}
                        <div className="h-full overflow-y-auto px-5 pt-6 pb-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
                          <Outlet />
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

