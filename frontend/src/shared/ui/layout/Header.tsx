import { Button } from '@/shared/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/model/useAuthStore';
import horizonBlueLogo from '@/assets/logo/horizon_blue.svg';

interface HeaderProps {
  userType?: string;
}

export const Header = ({ userType: initialUserType }: HeaderProps) => {
  void initialUserType;
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const userInfo = useAuthStore((state) => state.userInfo);
  const isLoggedIn = isAuthenticated;

  const handleLogoClick = () => {
    if (isLoggedIn) {
      navigate('/app/simulation');
    } else {
      navigate('/');
    }
  };

  const getUserBadge = () => {
    if (!userInfo) {
      return {
        label: '회원',
        className: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
      };
    }

    if (userInfo.role === 'COMPANYADMIN') {
      return {
        label: '기업관리자',
        className: 'bg-p-blue-dark text-p-white hover:bg-p-gray-medium',
      };
    }

    if (userInfo.role === 'USER' && userInfo.company?.companyId) {
      return {
        label: '기업회원',
        className: 'bg-p-blue-light text-p-black hover:bg-p-gray-2',
      };
    }

    if (userInfo.role === 'USER') {
      return {
        label: '일반회원',
        className: 'bg-p-gray-3 text-p-black hover:bg-p-gray-2',
      };
    }

    return {
      label: '관리자',
      className: 'bg-violet-100 text-violet-700 hover:bg-violet-200',
    };
  };

  return (
    <header className="h-14 bg-[#EFEFEF] flex items-center justify-between p-8 fixed top-0 left-0 right-0 z-50 border border-1 border-[#D9D9D9]">
      <div className="flex items-center cursor-pointer" onClick={handleLogoClick}>
        <img src={horizonBlueLogo} alt="PROTALKALL" className="h-8 w-auto" />
      </div>

      <div className="flex items-center gap-3">
        {isLoggedIn && userInfo ? (
          (() => {
            const badge = getUserBadge();
            return (
          <Button
            variant="ghost"
            className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors h-auto ${badge.className}`}
          >
            {badge.label}
          </Button>
            );
          })()
        ) : (
          <>
            <Button
              onClick={() => navigate('/login')}
              className="px-4 py-2 rounded-full text-sm font-bold bg-white text-p-blue-primary border border-p-blue-primary hover:bg-p-blue-light transition-colors h-auto"
            >
              로그인
            </Button>
            <Button
              onClick={() => navigate('/signup')}
              className="px-4 py-2 bg-p-blue-primary text-white rounded-full text-sm font-bold hover:bg-p-blue-primary transition-colors h-auto"
            >
              회원가입
            </Button>
          </>
        )}
      </div>
    </header>
  );
};
