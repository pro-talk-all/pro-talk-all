import { User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/shared/ui/page-header';
import { useAuthStore } from '@/features/auth';
import { SimulationHistorySection } from '@/features/simulation';
import { UserInfoSection } from '@/features/user';

export function MyPage() {
    const userInfo = useAuthStore((state) => state.userInfo);
    const navigate = useNavigate();

    if (!userInfo) return <div>로그인 정보가 없습니다.</div>;

    return (
        <div className="w-full">
            <PageHeader title="회원 정보" icon={<User />} className="mb-8" />
            <UserInfoSection userInfo={userInfo} />
            <SimulationHistorySection
                userId={userInfo.userId}
                onGoToSimulation={() => navigate('/app/simulation')}
            />
        </div>
    );
}
