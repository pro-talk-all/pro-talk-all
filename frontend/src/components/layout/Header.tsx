// 헤더도 배경색을 맞춰야 함
import { Button } from '@components/ui/button';
interface HeaderProps {
    userType?: string;
}

export const Header = ({ userType = '일반 회원' }: HeaderProps) => {
    return (
        <header className="h-14 bg-[#f3f4f6] flex items-center justify-between px-8 fixed top-0 left-0 right-0 z-50">
            {/* 로고 */}
            <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded font-bold">로고</span>
                <span className="text-xl font-extrabold text-black tracking-tight">PROTALKALL</span>
            </div>

            {/* 회원 타입 */}
            <Button
                variant="ghost"
                className="px-4 py-1.5 bg-gray-200 rounded-full text-sm font-bold text-gray-600 hover:bg-gray-300 transition-colors h-auto"
            >
                {userType}
            </Button>
        </header>
    );
};
