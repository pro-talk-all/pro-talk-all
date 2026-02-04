import { Button } from '@/shared/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/model/useAuthStore';

interface HeaderProps {
    userType?: string; // This prop might become redundant if we fetch internally, but keeping for compatibility
}



export const Header = ({ userType: initialUserType }: HeaderProps) => {
    const navigate = useNavigate();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const userInfo = useAuthStore((state) => state.userInfo);
    const logout = useAuthStore((state) => state.logout);
    const isLoggedIn = isAuthenticated;
    // const [userInfo, setUserInfo] = useState<UserInfo | null>(null); // Removed internal state
    // const isLoggedIn = localStorage.getItem('accessToken') !== null; // Removed localStorage check

    // useEffect for fetching user info removed as AuthContext handles it (or we rely on login/refresh)
    // If AuthContext doesn't fetch on refresh, we might need it here, but AuthContext implementation *did* fetch it.

    const handleLogoClick = () => {
        if (isLoggedIn) {
            navigate('/app');
        } else {
            navigate('/');
        }
    };

    // const handleLogout = () => {
    //     logout();
    //     navigate('/'); // AuthContext logout might not redirect, or we want explicit redirect
    // };

    const runRole = () => { // Removed role parameter as userInfo is already in scope
        if (!userInfo) return '회원'; // Default case if userInfo is null

        switch (userInfo.role) {
            case 'SERVICEADMIN': return '관리자';
            case 'COMPANYADMIN': return '기업 관리자';
            case 'USER':
                if (userInfo.company) {
                    return '기업 회원';
                }
                return '일반 회원';
            default: return '회원';
        }
    }

    return (
        <header className="h-14 bg-[#EFEFEF] flex items-center justify-between px-8 fixed top-0 left-0 right-0 z-50 shadow-sm">
            {/* 로고 */}
            <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={handleLogoClick}
            >
                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded font-bold">로고</span>
                <span className="text-xl font-extrabold text-black tracking-tight">PROTALKALL</span>
            </div>

            {/* 우측 상단 메뉴 */}
            <div className="flex items-center gap-3">
                {isLoggedIn && userInfo ? (
                    <>
                        <Button
                            variant="ghost"
                            className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold hover:bg-blue-200 transition-colors h-auto"
                        >
                            {runRole()}
                        </Button>
                        {/*<Button*/}
                        {/*    onClick={handleLogout}*/}
                        {/*    className="text-gray-500 hover:text-gray-700 text-sm font-medium bg-transparent hover:bg-transparent"*/}
                        {/*>*/}
                        {/*    로그아웃*/}
                        {/*</Button>*/}
                    </>
                ) : (
                    <>
                        <Button
                            onClick={() => navigate('/login')}
                            className="text-gray-600 hover:text-blue-600 font-medium text-sm bg-transparent hover:bg-transparent"
                        >
                            로그인
                        </Button>
                        <Button
                            onClick={() => navigate('/signup')}
                            className="px-4 py-2 bg-black text-white rounded-full text-sm font-bold hover:bg-gray-800 transition-colors h-auto"
                        >
                            회원가입
                        </Button>
                    </>
                )}
            </div>
        </header>
    );
};
