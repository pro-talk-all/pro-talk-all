import { useState, useEffect, useMemo } from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';
import { DatePickerPopup } from '@/shared/ui/date-picker-popup';
import { createPortal } from 'react-dom';
import { LearningStatisticsDashboard, StatCardSmall } from '@/widgets/learning-dashboard/LearningStatisticsDashboard';
import { learningStatisticsApi, type LearningStatisticsResponseDto } from '@/features/learningRecord/api/learningStatisticsApi';
import { simulationApi, type SimulationScoreResponseDto } from '@/features/simulation/api/simulationApi';

// ============================================
// 타입 정의
// ============================================

/** 직원 상세 데이터 */
export interface EmployeeDetailData {
    employeeId: string;
    name: string;
    learnedWords: number;
    completedSimulations: number;
    comprehension: number;
    accuracy: number;
    mannerScore: number;
    expression: number;
    clarity: number;
    // OJT 정책 요구사항 추가
    reqDecCount: number;
    reqSimulCount: number;
}

interface EmployeeDetailModalProps {
    employee: EmployeeDetailData;
    isOpen: boolean;
    onClose: () => void;
}


// ============================================
// 메인 모달 컴포넌트
// ============================================

export function EmployeeDetailModal({ employee, isOpen, onClose }: EmployeeDetailModalProps) {
    // 날짜 선택 상태
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    const [statistics, setStatistics] = useState<LearningStatisticsResponseDto | null>(null);
    const [simulationScores, setSimulationScores] = useState<SimulationScoreResponseDto | null>(null);

    useEffect(() => {
        if (isOpen && employee.employeeId) {
            Promise.all([
                learningStatisticsApi.getLearningStatistics(employee.employeeId),
                simulationApi.getSimulationScores(employee.employeeId)
            ]).then(([stats, scores]) => {
                setStatistics(stats);
                setSimulationScores(scores);
            }).catch(console.error);
        }
    }, [isOpen, employee.employeeId]);

    // 날짜 포맷팅
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}.${month}.${day}`;
    };

    // Logic moved to LearningStatisticsDashboard

    // 모달이 닫혀있으면 렌더링하지 않음
    if (!isOpen) return null;

    return createPortal(
        <>
            {/* 백드롭 오버레이 */}
            <div
                className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[200]"
                onClick={onClose}
            />

            {/* 모달 컨테이너 */}
            <div className="fixed inset-0 z-[210] flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
                <div className="w-full max-w-6xl bg-[#F3F4F6] rounded-xl shadow-2xl overflow-hidden flex flex-col h-[88vh]" onClick={(e) => e.stopPropagation()}>

                    {/* 모달 헤더 */}
                    <div className="flex items-center justify-between px-8 py-5 bg-[#EEEEEE] border-b border-gray-200/50">
                        <h2 className="text-xl font-bold text-text-light tracking-tight">
                            {employee.name} 분석 기록
                        </h2>
                        <div className="flex items-center space-x-3">
                            {/* 날짜 선택 버튼 */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                                    className="flex items-center space-x-2 bg-white border border-gray-200 rounded-md px-3 py-1.5 shadow-sm hover:bg-gray-50 transition"
                                >
                                    <Calendar className="w-4 h-4 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700">{selectedDate ? formatDate(selectedDate) : '날짜 선택'}</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </button>

                                {/* 날짜 선택 팝업 */}
                                {isDatePickerOpen && (
                                    <DatePickerPopup
                                        selected={selectedDate ?? undefined}
                                        onSelect={(date) => {
                                            if (date) setSelectedDate(date);
                                            setIsDatePickerOpen(false);
                                        }}
                                        onClose={() => setIsDatePickerOpen(false)}
                                    />
                                )}
                            </div>

                            {/* 전체 버튼 */}
                            <button
                                onClick={() => setSelectedDate(null)}
                                className={`bg-white border border-gray-200 rounded-md px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition ${!selectedDate ? 'bg-gray-100 font-bold ring-2 ring-gray-200' : ''}`}
                            >
                                전체
                            </button>

                            {/* 닫기 버튼 */}
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-gray-600 transition ml-2 p-1"
                            >
                                <X className="w-7 h-7" />
                            </button>
                        </div>
                    </div>

                    {/* 모달 콘텐츠 */}
                    <div className="p-6 md:p-8 overflow-y-auto flex-grow bg-[#F3F4F6]">
                        <LearningStatisticsDashboard
                            statistics={statistics}
                            simulationScores={simulationScores}
                            selectedDate={selectedDate}
                            defaultValues={{
                                learnedWords: employee.learnedWords,
                                completedSimulations: employee.completedSimulations,
                                scores: {
                                    comprehension: employee.comprehension,
                                    accuracy: employee.accuracy,
                                    mannerScore: employee.mannerScore,
                                    expression: employee.expression,
                                    clarity: employee.clarity
                                }
                            }}
                            extraStatCards={
                                <>
                                    {employee.reqDecCount > 0 && (
                                        <StatCardSmall title="필수 단어 수" value={`${employee.reqDecCount}개`} />
                                    )}
                                    {employee.reqSimulCount > 0 && (
                                        <StatCardSmall title="필수 시뮬레이션" value={`${employee.reqSimulCount}개`} />
                                    )}
                                </>
                            }
                            leftSectionClassName="w-full lg:w-5/12"
                            rightSectionClassName="w-full lg:w-7/12"
                        />
                    </div>
                </div>
            </div>
        </>,
        document.body
    );
}



