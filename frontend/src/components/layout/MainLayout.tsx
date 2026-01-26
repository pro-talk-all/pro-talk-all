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

            <div className="flex flex-1 overflow-hidden pt-14">
                {/* 사이드바 - 왼쪽 고정 */}
                <div className="flex-shrink-0">
                    <Sidebar
                        userName={userName}
                        temperature={progress}
                        currentPage={currentPage}
                        onNavigate={onNavigate}
                        onLogout={onLogout}
                    />
                </div>

                {/* 메인 콘텐츠 - 배경색을 회색으로 유지 */}
                <main className="flex-1 overflow-y-auto bg-[#f3f4f6] p-10">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
