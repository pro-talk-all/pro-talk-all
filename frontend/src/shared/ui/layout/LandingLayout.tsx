import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export const LandingLayout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 font-sans">
            {/* 상단 헤더 (전역 컴포넌트 재사용) */}
            <Header userType="PROTALKALL" />

            {/* 메인 콘텐츠 영역 (헤더 높이만큼 마진 추가) */}
            <main className="flex-1 w-full pt-14">
                <Outlet />
            </main>
        </div>
    );
};
