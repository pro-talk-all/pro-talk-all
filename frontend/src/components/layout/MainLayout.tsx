// 메인 레이아웃 컴포넌트
import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface MainLayoutProps {
    children: ReactNode;
    userName: string;
    progress: number;
    currentPage: string;
    onNavigate: (page: string) => void;
    onLogout: () => void;
}

export const MainLayout = ({
    children,
    userName,
    progress,
    currentPage,
    onNavigate,
    onLogout
}: MainLayoutProps) => {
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
                        onNavigate={onNavigate}
                        onLogout={onLogout}
                    />
                </div>

                {/* 메인 콘텐츠 */}
                <main className="flex-1 overflow-y-auto bg-[#F9F9F9] p-2.5 pt-5 pr-5 w-full">
                    <div className="mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
