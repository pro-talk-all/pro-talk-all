// 시뮬레이션 카드 컴포넌트
import { Mail, MessageCircle, Phone } from 'lucide-react';
import type { Simulation } from '../types/simulation.types';

interface SimulationCardProps {
    simulation: Simulation;
    onClick?: (id: string) => void;
}

export const SimulationCard = ({ simulation, onClick }: SimulationCardProps) => {
    const isBlueVariant = simulation.isInProgress; // 진행 중이면 파란색 카드

    // 카테고리 스타일
    const categoryLabel = simulation.category === 'boss' ? '직장 상사' : '교수님';
    const categoryBg = isBlueVariant
        ? 'bg-white/20 text-white border border-white/30'
        : 'bg-gray-200 text-gray-600';

    // 원형 프로그레스 계산
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = simulation.score
        ? circumference - (simulation.score / 100) * circumference
        : circumference;

    return (
        <div
            className={`relative rounded-[20px] p-7 shadow-sm transition-all cursor-pointer group hover:-translate-y-1 hover:shadow-lg
        ${isBlueVariant ? 'bg-[#5B85EA] text-white' : 'bg-white hover:border-gray-200 border border-transparent'}`}
            onClick={() => onClick?.(simulation.id)}
        >
            {/* 파란색 카드일 때 구분선 */}
            {isBlueVariant && (
                <div className="absolute left-8 right-32 top-1/2 h-px bg-white/30 transform -translate-y-1/2"></div>
            )}

            <div className="flex items-center justify-between relative z-10">
                <div className="flex-1 pr-4"> {/* 텍스트 영역에 오른쪽 패딩 추가하여 겹침 방지 */}
                    <div className="flex items-center gap-2 mb-3">
                        {/* 타입 아이콘 */}
                        {simulation.type === 'mail' && <Mail className={`w-4 h-4 ${isBlueVariant ? 'text-white' : 'text-gray-500'}`} />}
                        {simulation.type === 'chat' && <MessageCircle className={`w-4 h-4 ${isBlueVariant ? 'text-white' : 'text-gray-500'}`} />}
                        {simulation.type === 'call' && <Phone className={`w-4 h-4 ${isBlueVariant ? 'text-white' : 'text-gray-500'}`} />}

                        {/* 카테고리 뱃지 */}
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold tracking-wide ${categoryBg}`}>
                            {categoryLabel}
                        </span>
                        {/* 제목 */}
                        <h3 className={`text-lg font-bold ${isBlueVariant ? 'text-white' : 'text-gray-900'}`}>
                            {simulation.title}
                        </h3>
                    </div>

                    {/* 설명 */}
                    <p className={`text-sm leading-relaxed ${isBlueVariant ? 'text-blue-50' : 'text-gray-500'} font-medium`}>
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
                                    stroke={isBlueVariant ? "rgba(255,255,255,0.3)" : "#E5E7EB"}
                                    strokeWidth="6"
                                    fill="none"
                                />
                                <circle
                                    cx="50%"
                                    cy="50%"
                                    r={radius}
                                    stroke={isBlueVariant ? "#FFFFFF" : "#5B85EA"}
                                    strokeWidth="6"
                                    fill="none"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <span className={`absolute inset-0 flex items-center justify-center text-xl font-bold ${isBlueVariant ? 'text-white' : 'text-gray-900'}`}>
                                {simulation.score}
                            </span>
                        </div>
                    ) : simulation.isInProgress ? (
                        // 플레이 버튼 (큰 삼각형)
                        <div className="w-20 h-20 flex items-center justify-center">
                            <svg width="56" height="56" viewBox="0 0 24 24" fill="currentColor" className="text-white drop-shadow-md">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                    ) : (
                        // 진행 전
                        <div className="w-14 h-14 border-2 border-gray-100 rounded-full flex items-center justify-center bg-gray-50">
                            <span className="text-gray-300 text-xs">—</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
