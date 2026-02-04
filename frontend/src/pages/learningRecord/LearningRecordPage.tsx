import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { YearlyCalendar } from "@/shared/ui/yearly-calendar";
import { DatePickerPopup } from "@/shared/ui/date-picker-popup";
import { TooltipInfo } from "@/shared/ui/tooltip-info";
import { WaveTemperature } from "@/shared/ui/wave-temperature";
import { ChevronDown, Calendar as CalendarIcon, Info } from 'lucide-react';
import { learningStatisticsApi, type LearningStatisticsResponseDto } from '@/features/learningRecord/api/learningStatisticsApi';
import { useAuthStore } from '@/features/auth/model/useAuthStore';

// ============================================
// 타입 정의
// ============================================

interface SkillData {
    name: string;
    score: number;
    description: string;
}

// ============================================
// 5각형 레이더 차트 컴포넌트
// ============================================

interface PentagonChartProps {
    data: number[]; // 0-100 사이의 값 5개
    labels: string[];
}

function PentagonChart({ data, labels }: PentagonChartProps) {
    const centerX = 150;
    const centerY = 150;
    const maxRadius = 100;
    const levels = 4;

    // 오각형 꼭지점 계산 (상단부터 시계방향)
    const getPoint = (index: number, radius: number) => {
        const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        return { x, y };
    };

    // 그리드 라인 생성
    const gridLines: React.ReactElement[] = [];
    for (let level = 1; level <= levels; level++) {
        const radius = (maxRadius / levels) * level;
        const points: string[] = [];
        for (let i = 0; i < 5; i++) {
            const { x, y } = getPoint(i, radius);
            points.push(`${x},${y}`);
        }
        gridLines.push(
            <polygon
                key={level}
                points={points.join(' ')}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray={level < levels ? "4,4" : "none"}
            />
        );
    }

    // 축 라인 생성
    const axisLines: React.ReactElement[] = [];
    for (let i = 0; i < 5; i++) {
        const { x, y } = getPoint(i, maxRadius);
        axisLines.push(
            <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray="4,4"
            />
        );
    }

    // 데이터가 없으면 빈 차트 반환
    if (!data || data.length === 0 || !labels || labels.length === 0) {
        return (
            <svg viewBox="0 0 300 300" className="w-full h-full max-h-[300px] mx-auto">
                {gridLines}
                {axisLines}
            </svg>
        );
    }

    // 데이터 영역 생성
    const dataPoints = data.map((value, index) => {
        const radius = (value / 100) * maxRadius;
        return getPoint(index, radius);
    });
    const dataPolygonPoints = dataPoints.map(p => `${p.x},${p.y}`).join(' ');

    // 라벨 위치 계산
    const labelPositions = labels.map((label, index) => {
        const { x, y } = getPoint(index, maxRadius + 35);
        return { label, x, y };
    });

    return (
        <svg viewBox="0 0 300 300" className="w-full h-full max-h-[300px] mx-auto">
            {/* 그리드 */}
            {gridLines}
            {/* 축 */}
            {axisLines}
            {/* 데이터 영역 */}
            <polygon
                points={dataPolygonPoints}
                fill="rgba(58, 120, 233, 0.2)"
                stroke="#3A78E9"
                strokeWidth="2"
            />
            {/* 라벨 */}
            {labelPositions.map((item, index) => (
                <text
                    key={index}
                    x={item.x}
                    y={item.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs font-bold fill-gray-700 font-sans"
                >
                    {item.label}
                </text>
            ))}
        </svg>
    );
};

// ============================================
// 원형 진행 바 컴포넌트
// ============================================

interface CircularProgressProps {
    score: number;
    size?: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ score, size = 52 }) => {
    const strokeWidth = 4;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    className="text-gray-100"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                />
                <circle
                    className="text-primary"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900">
                {score}
            </span>
        </div>
    );
};

// ============================================
// 메인 컴포넌트
// ============================================

export const LearningRecordPage: React.FC = () => {
    const { userInfo } = useAuthStore();
    const location = useLocation();
    const [analysisDate, setAnalysisDate] = useState<Date | undefined>(new Date());
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);

    // API 데이터 상태
    const [statistics, setStatistics] = useState<LearningStatisticsResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // 외부 클릭 시 DatePicker 닫기
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
                setIsDatePickerOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // 학습 통계 데이터 가져오기
    useEffect(() => {
        const fetchStatistics = async () => {
            if (!userInfo?.userId) {
                setError('사용자 정보를 찾을 수 없습니다.');
                setIsLoading(false);
                return;
            }

            try {
                // 로딩 상태는 첫 로드시에만 보여주거나, 조용히 갱신하려면 제거 가능. 여기서는 명확한 갱신을 위해 유지.
                setIsLoading(true);
                const data = await learningStatisticsApi.getLearningStatistics(userInfo.userId);
                setStatistics(data);
            } catch (err) {
                console.error('Failed to fetch learning statistics:', err);
                setError('학습 기록을 불러오는데 실패했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchStatistics();
    }, [userInfo?.userId, location.key]);

    // 매너온도 툴팁 상태
    const [isMannerTooltipOpen, setIsMannerTooltipOpen] = useState(false);
    const mannerTooltipRef = useRef<HTMLDivElement>(null);

    // 통계 데이터 (API 데이터 또는 기본값)
    // 유틸리티함수: 날짜 비교 (년, 월, 일만 비교) - 문자열 파싱 방식
    const isSameDate = (logDateStr: string, targetDate: Date) => {
        // logDateStr is "YYYY-MM-DD"
        const [y, m, d] = logDateStr.split('-').map(Number);
        return y === targetDate.getFullYear() &&
            (m - 1) === targetDate.getMonth() &&
            d === targetDate.getDate();
    };

    // 통계 데이터 (API 데이터 또는 기본값)
    const streakDays = statistics?.streakDays || 0;
    const temperature = userInfo?.mannerTemp ?? 36.5;

    // 선택된 날짜에 따라 표시할 데이터 계산 (기본값: 오늘)
    let displayedLearnedWords = 0;
    let displayedCompletedSimulations = 0;

    if (analysisDate) {
        // 날짜 선택 모드 (오늘 포함)
        if (statistics?.studiedLogs) {
            const targetLog = statistics.studiedLogs.find(log => isSameDate(log.date, analysisDate));
            if (targetLog) {
                displayedLearnedWords = targetLog.correctVocabCount;
                displayedCompletedSimulations = targetLog.simulationCount;
            }
        }
    } else {
        // 전체 보기 모드 ('전체' 버튼 클릭 시)
        displayedLearnedWords = statistics?.totalVocabCount || 0;
        displayedCompletedSimulations = statistics?.totalSimulCount || 0;
    }

    // 스킬 데이터 (API 데이터 기반)
    const skills: SkillData[] = statistics ? [
        { name: '이해력', score: statistics.scoreComprehension, description: '말이나 글의 내용을 제대로 이해하고 맥락까지 파악하는 능력이에요.' },
        { name: '정확도', score: statistics.scoreAccuracy, description: '문법적 오류없이, 상황에 맞는 적절한 어휘를 선택하는 능력이에요.' },
        { name: '공적 매너', score: statistics.scoreEtiquette, description: '공식적인 상황에 어울리는 말투와 표현을 사용하고, 상대방에게 불편함을 주지 않는 언어적 태도에요.' },
        { name: '표현력', score: statistics.scoreExpression, description: '유사한 의미를 여러 어휘와 문장 구조로 풍부하게 표현하는 능력이에요.' },
        { name: '명확도', score: statistics.scoreClarity, description: '듣거나 읽는 사람이 추가 설명 없이도 쉽게 이해하도록 전달하는 능력이에요.' },
    ] : [];

    // 레이더 차트용 데이터
    const chartData = skills.map(s => s.score);
    const chartLabels = skills.map(s => s.name);

    // 학습 로그 데이터 (API 데이터)
    const studiedLogs = statistics?.studiedLogs || [];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-600">학습 기록을 불러오는 중...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-red-600">{error}</div>
            </div>
        );
    }

    return (
        <div className="bg-background-light w-full h-full p-6 flex flex-col gap-4 overflow-y-auto font-sans rounded-[10px]">
            {/* 상단 섹션: 38% 높이, 반응형 - 작은 화면에서 세로 스택 */}
            <section className="w-full lg:h-[38%] lg:min-h-[280px] flex flex-col lg:flex-row gap-4">

                {/* 1. 왼쪽: 연속 학습 & 매너 온도 (세로 스택) */}
                <div className="w-full lg:w-[30%] lg:min-w-[260px] flex flex-col sm:flex-row lg:flex-col gap-4">
                    {/* 연속 학습 카드 */}
                    <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 flex-1 p-5 flex flex-col justify-center min-h-[120px]">
                        <div className="flex items-start justify-between mb-2">
                            <span className="text-2xl">🔥</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                            연속 학습 {streakDays} 일째
                        </h3>
                        <p className="text-sm text-gray-500">
                            매너온도
                        </p>
                    </div>

                    {/* 매너 온도 카드 */}
                    <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 flex-1 relative flex flex-col z-10 min-h-[120px]">
                        <div className="p-5 z-20">
                            <div className="flex items-center gap-1 mb-4 relative z-30" ref={mannerTooltipRef}>
                                <span className="text-sm text-gray-500 font-medium">현재 매너 온도</span>
                                <button
                                    onClick={() => setIsMannerTooltipOpen(!isMannerTooltipOpen)}
                                    className="p-0.5 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <Info className="w-4 h-4 text-gray-400 cursor-help" />
                                </button>
                                <TooltipInfo
                                    title="매너온도 정보"
                                    description="매너온도는 이해력, 정확도, 공적 매너, 표현력, 명확도 등을 종합적으로 분석하여 산출됩니다."
                                    isOpen={isMannerTooltipOpen}
                                    onClose={() => setIsMannerTooltipOpen(false)}
                                    className="bottom-full left-[85px] mb-2"
                                />
                            </div>
                            <div className="text-4xl font-bold text-primary">
                                {temperature}°C
                            </div>
                        </div>
                        {/* 물결 배경 - 애니메이션 파도 */}
                        <div className="absolute inset-0 overflow-hidden rounded-[10px]">
                            <WaveTemperature temperature={temperature} className="absolute inset-0" />
                        </div>
                    </div>
                </div>

                {/* 2. 우측: GitHub 스타일 연간 캘린더 */}
                <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 flex-1 p-4 flex items-center overflow-hidden min-h-[200px]">
                    <YearlyCalendar
                        year={new Date().getFullYear()}
                        studiedLogs={studiedLogs}
                        className="w-full"
                    />
                </div>
            </section>

            {/* 하단 섹션: 나머지 높이 (약 60%), 반응형 */}
            <section className="flex-1 flex flex-col gap-3 lg:min-h-[480px]">
                {/* 섹션 헤더 */}
                <div className="flex flex-wrap justify-between items-center gap-2 shrink-0">
                    <h2 className="text-lg font-bold text-gray-900">사용자 분석 기록</h2>
                    <div className="flex gap-2">
                        <div className="relative" ref={datePickerRef}>
                            <button
                                onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                                className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition shadow-sm"
                            >
                                <CalendarIcon className="w-3.5 h-3.5" />
                                {analysisDate ? `${analysisDate.getFullYear()}.${String(analysisDate.getMonth() + 1).padStart(2, '0')}.${String(analysisDate.getDate()).padStart(2, '0')}` : '날짜 선택'}
                                <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                            {isDatePickerOpen && (
                                <DatePickerPopup
                                    selected={analysisDate}
                                    onSelect={setAnalysisDate}
                                    onClose={() => setIsDatePickerOpen(false)}
                                />
                            )}
                        </div>
                        <button
                            onClick={() => setAnalysisDate(undefined)}
                            className={`bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs text-gray-700 hover:bg-gray-50 transition font-medium shadow-sm ${!analysisDate ? 'bg-gray-100 font-bold' : ''}`}
                        >
                            전체
                        </button>
                    </div>
                </div>

                {/* 하단 컨텐츠 그리드 - 반응형 */}
                <div className="flex flex-col lg:flex-row w-full gap-4 flex-1 min-h-0">

                    {/* 왼쪽: 통계 + 차트 */}
                    <div className="flex flex-col gap-4 w-full lg:w-[60%]">
                        {/* 통계 카드 2개 */}
                        <div className="grid grid-cols-2 gap-4 shrink-0">
                            <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 px-5 py-4 flex flex-col justify-center">
                                <p className="text-xs text-gray-500 mb-1">맞춘 단어</p>
                                <div className="text-2xl font-bold text-gray-900">{displayedLearnedWords ?? 0}개</div>
                            </div>
                            <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 px-5 py-4 flex flex-col justify-center">
                                <p className="text-xs text-gray-500 mb-1">완료한 시뮬레이션</p>
                                <div className="text-2xl font-bold text-gray-900">{displayedCompletedSimulations ?? 0}개</div>
                            </div>
                        </div>

                        {/* 5각형 레이더 차트 (남은 높이 꽉 채움) */}
                        <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 flex-1 flex items-center justify-center relative min-h-[280px] lg:min-h-0 p-4">
                            <PentagonChart data={chartData} labels={chartLabels} />
                        </div>
                    </div>

                    {/* 오른쪽: 스킬 상세 리스트 (남은 높이 꽉 채움) */}
                    <div className="bg-card-light rounded-[10px] shadow-custom border border-gray-200 w-full lg:w-[40%] flex flex-col p-5 gap-0 overflow-y-auto min-h-[300px] lg:min-h-0">
                        {skills.map((skill, index) => (
                            <div key={index} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0 last:pb-0 first:pt-0">
                                <CircularProgress score={skill.score} size={48} />
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-base font-bold text-primary mb-0.5">{skill.name}</h4>
                                    <p className="text-[11px] text-gray-500 leading-tight line-clamp-2">
                                        {skill.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LearningRecordPage;
