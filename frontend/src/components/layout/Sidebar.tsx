// 사이드바 컴포넌트
import { Button } from '@components/ui/button';

interface SidebarProps {
    userName: string;
    temperature?: number; // 매너온도
    currentPage: string;
    onNavigate: (page: string) => void;
    onLogout: () => void;
}

const menuItems = [
    { id: 'simulation', label: '시뮬레이션', icon: 'pencil' },
    { id: 'vocabulary', label: '단어장', icon: 'book' },
    { id: 'history', label: '학습 기록', icon: 'chart' },
    { id: 'mypage', label: '마이페이지', icon: 'user' },
    { id: 'chat', label: '채팅', icon: 'chat' },
];

const getIcon = (iconName: string, isActive: boolean, isBlueBg: boolean = false) => {
    const color = isBlueBg ? 'text-white' : (isActive ? 'text-blue-600' : 'text-gray-400');

    switch (iconName) {
        case 'pencil':
            return (
                <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
            );
        case 'book':
            return (
                <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            );
        case 'chart':
            return (
                <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            );
        case 'user':
            return (
                <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            );
        case 'chat':
            return (
                <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            );
        default:
            return null;
    }
};

export const Sidebar = ({ userName, temperature = 36.5, currentPage, onNavigate, onLogout }: SidebarProps) => {
    return (
        <aside className="w-64 min-w-64 h-full bg-[#efefef] flex flex-col p-4 rounded-2xl border border-1 border-[#D9D9D9]">
            <div className="bg-transparent pl-2 pt-4 pb-8">
                <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-1">{userName}님,</h2>
                <p className="text-gray-500 text-lg font-light">어서오세요</p>

                {/* 매너온도 바 */}
                <div className="mt-6">
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 mb-1">
                        <span>매너온도</span>
                        <span className="text-gray-400">ℹ️</span>
                    </div>
                    <div className="relative w-full h-8 bg-white rounded-full p-1 flex items-center shadow-sm">
                        <div
                            className="h-full bg-blue-500 rounded-full flex items-center justify-end pr-2 text-[10px] text-white font-bold transition-all duration-500"
                            style={{ width: `${(temperature / 100) * 100}%`, minWidth: '30%' }}
                        >
                            {temperature}℃
                        </div>
                    </div>
                </div>
            </div>

            {/* 네비게이션 메뉴 */}
            <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                        <Button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            variant="ghost"
                            className={`w-full flex items-center justify-start gap-4 px-4 py-3 rounded-xl transition-all h-auto ${isActive
                                ? 'bg-blue-50 text-blue-600 font-bold'
                                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {getIcon(item.icon, isActive)}
                            <span className="text-base">{item.label}</span>
                        </Button>
                    );
                })}
            </nav>

            {/* 로그아웃 */}
            <div className="pt-8 pb-4 px-2">
                <Button
                    onClick={onLogout}
                    variant="ghost"
                    className="flex items-center gap-3 text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium w-full justify-start pl-0 h-auto bg-transparent hover:bg-transparent"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span>로그아웃</span>
                </Button>
            </div>
        </aside>
    );
};
