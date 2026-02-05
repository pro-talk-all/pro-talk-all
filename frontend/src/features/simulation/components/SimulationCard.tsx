// 시뮬레이션 카드 컴포넌트
import { Mail, MessageCircle, Phone } from 'lucide-react';
import type { Simulation } from '../types/simulation.types';

interface SimulationCardProps {
    simulation: Simulation;
    onClick?: (id: string) => void;
}

export const SimulationCard = ({ simulation, onClick }: SimulationCardProps) => {
    // 카테고리 스타일
    const categoryLabelMap: Record<string, string> = {
        STUDENT: '대학생활',
        NEW_EMPLOYEE: '신입사원',
        COMPANY: '회사생활',
    };
    const categoryLabel = categoryLabelMap[simulation.category] || simulation.category;

    // 원형 프로그레스 계산
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = simulation.score
        ? circumference - (simulation.score / 100) * circumference
        : circumference;

    return (
        <div
            className="relative rounded-[20px] p-7 shadow-sm transition-all cursor-pointer group hover:-translate-y-1 hover:shadow-lg bg-white hover:bg-[#5B85EA] border border-transparent"
            onClick={() => onClick?.(simulation.id)}
        >
            {/* 파란색 카드일 때 구분선 (Hover시 표시) */}
            <div className="absolute left-8 right-32 top-1/2 h-px bg-white/30 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="flex items-center justify-between relative z-10">
                <div className="flex-1 pr-4"> {/* 텍스트 영역에 오른쪽 패딩 추가하여 겹침 방지 */}
                    <div className="flex items-center gap-2 mb-3">
                        {/* 타입 아이콘 */}
                        {simulation.type === 'mail' && <Mail className="w-4 h-4 text-gray-500 group-hover:text-white" />}
                        {simulation.type === 'chat' && <MessageCircle className="w-4 h-4 text-gray-500 group-hover:text-white" />}
                        {simulation.type === 'call' && <Phone className="w-4 h-4 text-gray-500 group-hover:text-white" />}

                        {/* 카테고리 뱃지 */}
                        <span className="px-3 py-1 rounded-lg text-xs font-bold tracking-wide bg-gray-200 text-gray-600 border border-transparent group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30">
                            {categoryLabel}
                        </span>
                        {/* 제목 */}
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-white">
                            {simulation.title}
                        </h3>
                    </div>

                    {/* 설명 */}
                    <p className="text-sm leading-relaxed font-medium text-gray-500 group-hover:text-blue-50">
                        {simulation.description}
                    </p>
                </div>

                {/* 우측 아이콘 (점수 또는 플레이 버튼) */}
                <div className="flex-shrink-0 ml-4">
                    {simulation.isCompleted && simulation.score !== undefined ? (
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            {/* 배경 원 */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="50%"
                                    cy="50%"
                                    r={radius}
                                    className="stroke-gray-200 group-hover:stroke-white/30"
                                    strokeWidth="6"
                                    fill="none"
                                />
                                <circle
                                    cx="50%"
                                    cy="50%"
                                    r={radius}
                                    className="stroke-[#5B85EA] group-hover:stroke-white"
                                    strokeWidth="6"
                                    fill="none"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-900 group-hover:text-white">
                                {simulation.score}
                            </span>
                        </div>
                    ) : (
                        // 진행 전
                        // 플레이 버튼 (큰 삼각형)
                        <div className="relative w-20 h-20 flex items-center justify-center">
                            <div className="w-14 h-14 border-2 border-gray-100 rounded-full flex items-center justify-center bg-gray-50">
                                <svg width="56" height="56" viewBox="0 0 24 24" className="text-[#5B85EA] group-hover:drop-shadow-md">
                                    <path
                                        d="M8.8 5.7C8.1 5.2 7 5.7 7 6.6v10.8c0 .9 1.1 1.4 1.8.9l8.4-5.4c.6-.4.6-1.3 0-1.7L8.8 5.7z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
