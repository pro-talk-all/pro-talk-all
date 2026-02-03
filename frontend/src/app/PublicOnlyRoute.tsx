import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/model/useAuthStore';

const PublicOnlyRoute = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    // 사용자가 이미 로그인 되어 있다면 로그인, 회원가입 페이지로 리다이렉트 못하게 함.
    return isAuthenticated ? <Navigate to="/app/simulation" replace /> : <Outlet />;
};

export default PublicOnlyRoute;
