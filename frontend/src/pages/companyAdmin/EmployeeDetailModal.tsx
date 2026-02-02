import { useState } from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';
import { DatePickerPopup } from '@/components/ui/date-picker-popup';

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
}

interface EmployeeDetailModalProps {
    employee: EmployeeDetailData;
    isOpen: boolean;
    onClose: () => void;
}

// ============================================
// 능력치 설명 데이터
// ============================================

interface AbilityInfo {
    key: keyof Pick<EmployeeDetailData, 'comprehension' | 'accuracy' | 'mannerScore' | 'expression' | 'clarity'>;
    title: string;
    description: string;
}

const abilityInfoList: AbilityInfo[] = [
    {
        key: 'comprehension',
        title: '이해력',
        description: '말이나 글의 내용을 제대로 이해하고 맥락까지 파악하는 능력이에요.',
    },
    {
        key: 'accuracy',
        title: '정확도',
        description: '문법적 오류없이, 상황에 맞는 적절한 어휘를 선택하는 능력이에요.',
    },
    {
        key: 'mannerScore',
        title: '공적 매너',
        description: '공식적인 상황에 어울리는 말투와 표현을 사용하고, 상대방에게 불편함을 주지 않는 언어적 태도에요.',
    },
    {
        key: 'expression',
        title: '표현력',
        description: '유사한 의미를 여러 어휘와 문장 구조로 풍부하게 표현하는 능력이에요.',
    },
    {
        key: 'clarity',
        title: '명확도',
        description: '듣거나 읽는 사람이 추가 설명 없이도 쉽게 이해하도록 전달하는 능력이에요.',
    },
];

// ============================================
// 원형 점수 표시 컴포넌트 (모달용 - 큰 사이즈)
// ============================================

interface CircularScoreLargeProps {
    score: number;
}

function CircularScoreLarge({ score }: CircularScoreLargeProps) {
    return (
        <div className="flex-shrink-0 w-16 h-16 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* 배경 원 */}
                <path
                    className="text-gray-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* 프로그레스 원 */}
                <path
                    className="text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={`${score}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
            </svg>
            <span className="absolute text-lg font-bold text-text-light">{score}</span>
        </div>
    );
}

// ============================================
// 통계 카드 컴포넌트 (모달용)
// ============================================

interface StatCardSmallProps {
    title: string;
    value: string;
}

function StatCardSmall({ title, value }: StatCardSmallProps) {
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col justify-between h-36">
            <span className="text-sm text-gray-400 font-medium">{title}</span>
            <div className="text-3xl font-bold text-text-light">{value}</div>
        </div>
    );
}

// ============================================
// 능력 항목 컴포넌트
// ============================================

interface AbilityItemProps {
    score: number;
    title: string;
    description: string;
}

function AbilityItem({ score, title, description }: AbilityItemProps) {
    return (
        <div className="flex items-start gap-6">
            <CircularScoreLarge score={score} />
            <div className="flex-grow pt-1">
                <h3 className="text-lg font-bold text-primary mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    {description}
                </p>
            </div>
        </div>
    );
}

// ============================================
// 메인 모달 컴포넌트
// ============================================

export function EmployeeDetailModal({ employee, isOpen, onClose }: EmployeeDetailModalProps) {
    // 날짜 선택 상태
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    // 날짜 포맷팅
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}.${month}.${day}`;
    };

    // 모달이 닫혀있으면 렌더링하지 않음
    if (!isOpen) return null;

    return (
        <>
            {/* 백드롭 오버레이 */}
            <div
                className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-40"
                onClick={onClose}
            />

            {/* 모달 컨테이너 */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="w-full max-w-6xl bg-[#F3F4F6] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">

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
                                    <span className="text-sm font-medium text-gray-700">{formatDate(selectedDate)}</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </button>

                                {/* 날짜 선택 팝업 */}
                                {isDatePickerOpen && (
                                    <DatePickerPopup
                                        selected={selectedDate}
                                        onSelect={(date) => {
                                            if (date) setSelectedDate(date);
                                        }}
                                        onClose={() => setIsDatePickerOpen(false)}
                                    />
                                )}
                            </div>

                            {/* 전체 버튼 */}
                            <button className="bg-white border border-gray-200 rounded-md px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition">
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
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">

                            {/* 왼쪽 영역: 통계 카드 + 차트 */}
                            <div className="lg:col-span-5 flex flex-col gap-6">
                                {/* 통계 카드 그리드 */}
                                <div className="grid grid-cols-2 gap-6">
                                    <StatCardSmall title="학습한 단어" value={`${employee.learnedWords}개`} />
                                    <StatCardSmall title="완료한 시뮬레이션" value={`${employee.completedSimulations}개`} />
                                </div>

                                {/* 차트 영역 (플레이스홀더) */}
                                <div className="bg-white rounded-xl shadow-sm flex items-center justify-center flex-grow min-h-[300px]">
                                    <div className="text-center">
                                        <span className="text-2xl text-gray-800 font-normal">chart.js 그래프</span>
                                    </div>
                                </div>
                            </div>

                            {/* 오른쪽 영역: 능력치 목록 */}
                            <div className="lg:col-span-7 bg-white rounded-xl shadow-sm px-8 py-8 overflow-y-auto">
                                <div className="space-y-8">
                                    {abilityInfoList.map((ability) => (
                                        <AbilityItem
                                            key={ability.key}
                                            score={employee[ability.key]}
                                            title={ability.title}
                                            description={ability.description}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

import { useState } from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';
import { DatePickerPopup } from "@/shared/ui/date-picker-popup";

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
}

interface EmployeeDetailModalProps {
    employee: EmployeeDetailData;
    isOpen: boolean;
    onClose: () => void;
}

// ============================================
// 능력치 설명 데이터
// ============================================

interface AbilityInfo {
    key: keyof Pick<EmployeeDetailData, 'comprehension' | 'accuracy' | 'mannerScore' | 'expression' | 'clarity'>;
    title: string;
    description: string;
}

const abilityInfoList: AbilityInfo[] = [
    {
        key: 'comprehension',
        title: '이해력',
        description: '말이나 글의 내용을 제대로 이해하고 맥락까지 파악하는 능력이에요.',
    },
    {
        key: 'accuracy',
        title: '정확도',
        description: '문법적 오류없이, 상황에 맞는 적절한 어휘를 선택하는 능력이에요.',
    },
    {
        key: 'mannerScore',
        title: '공적 매너',
        description: '공식적인 상황에 어울리는 말투와 표현을 사용하고, 상대방에게 불편함을 주지 않는 언어적 태도에요.',
    },
    {
        key: 'expression',
        title: '표현력',
        description: '유사한 의미를 여러 어휘와 문장 구조로 풍부하게 표현하는 능력이에요.',
    },
    {
        key: 'clarity',
        title: '명확도',
        description: '듣거나 읽는 사람이 추가 설명 없이도 쉽게 이해하도록 전달하는 능력이에요.',
    },
];

// ============================================
// 원형 점수 표시 컴포넌트 (모달용 - 큰 사이즈)
// ============================================

interface CircularScoreLargeProps {
    score: number;
}

function CircularScoreLarge({ score }: CircularScoreLargeProps) {
    return (
        <div className="flex-shrink-0 w-16 h-16 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* 배경 원 */}
                <path
                    className="text-gray-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* 프로그레스 원 */}
                <path
                    className="text-primary"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={`${score}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
            </svg>
            <span className="absolute text-lg font-bold text-text-light">{score}</span>
        </div>
    );
}

// ============================================
// 통계 카드 컴포넌트 (모달용)
// ============================================

interface StatCardSmallProps {
    title: string;
    value: string;
}

function StatCardSmall({ title, value }: StatCardSmallProps) {
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm flex flex-col justify-between h-36">
            <span className="text-sm text-gray-400 font-medium">{title}</span>
            <div className="text-3xl font-bold text-text-light">{value}</div>
        </div>
    );
}

// ============================================
// 능력 항목 컴포넌트
// ============================================

interface AbilityItemProps {
    score: number;
    title: string;
    description: string;
}

function AbilityItem({ score, title, description }: AbilityItemProps) {
    return (
        <div className="flex items-start gap-6">
            <CircularScoreLarge score={score} />
            <div className="flex-grow pt-1">
                <h3 className="text-lg font-bold text-primary mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    {description}
                </p>
            </div>
        </div>
    );
}

// ============================================
// 메인 모달 컴포넌트
// ============================================

export function EmployeeDetailModal({ employee, isOpen, onClose }: EmployeeDetailModalProps) {
    // 날짜 선택 상태
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    // 날짜 포맷팅
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}.${month}.${day}`;
    };

    // 모달이 닫혀있으면 렌더링하지 않음
    if (!isOpen) return null;

    return (
        <>
            {/* 백드롭 오버레이 */}
            <div
                className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-40"
                onClick={onClose}
            />

            {/* 모달 컨테이너 */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="w-full max-w-6xl bg-[#F3F4F6] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">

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
                                    <span className="text-sm font-medium text-gray-700">{formatDate(selectedDate)}</span>
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                </button>

                                {/* 날짜 선택 팝업 */}
                                {isDatePickerOpen && (
                                    <DatePickerPopup
                                        selected={selectedDate}
                                        onSelect={(date) => {
                                            if (date) setSelectedDate(date);
                                        }}
                                        onClose={() => setIsDatePickerOpen(false)}
                                    />
                                )}
                            </div>

                            {/* 전체 버튼 */}
                            <button className="bg-white border border-gray-200 rounded-md px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition">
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
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">

                            {/* 왼쪽 영역: 통계 카드 + 차트 */}
                            <div className="lg:col-span-5 flex flex-col gap-6">
                                {/* 통계 카드 그리드 */}
                                <div className="grid grid-cols-2 gap-6">
                                    <StatCardSmall title="학습한 단어" value={`${employee.learnedWords}개`} />
                                    <StatCardSmall title="완료한 시뮬레이션" value={`${employee.completedSimulations}개`} />
                                </div>

                                {/* 차트 영역 (플레이스홀더) */}
                                <div className="bg-white rounded-xl shadow-sm flex items-center justify-center flex-grow min-h-[300px]">
                                    <div className="text-center">
                                        <span className="text-2xl text-gray-800 font-normal">chart.js 그래프</span>
                                    </div>
                                </div>
                            </div>

                            {/* 오른쪽 영역: 능력치 목록 */}
                            <div className="lg:col-span-7 bg-white rounded-xl shadow-sm px-8 py-8 overflow-y-auto">
                                <div className="space-y-8">
                                    {abilityInfoList.map((ability) => (
                                        <AbilityItem
                                            key={ability.key}
                                            score={employee[ability.key]}
                                            title={ability.title}
                                            description={ability.description}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
