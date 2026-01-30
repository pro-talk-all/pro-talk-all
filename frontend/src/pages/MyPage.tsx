import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Calendar as CalendarIcon, Play, Edit2 } from 'lucide-react';
import { DatePickerPopup } from '@/components/ui/date-picker-popup';

// UI만 구현되어있음

// ============================================
// 타입 정의
// ============================================

interface SimulationRecord {
    id: number;
    date: string;
    category: string;
    title: string;
    score: number;
}

// ============================================
// 원형 점수 컴포넌트
// ============================================

interface CircularScoreProps {
    score: number;
    size?: number;
}

const CircularScore: React.FC<CircularScoreProps> = ({ score, size = 48 }) => {
    const strokeWidth = 3;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
            <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
                <circle
                    className="text-gray-200"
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
// 시뮬레이션 기록 카드 컴포넌트
// ============================================

interface SimulationCardProps {
    record: SimulationRecord;
}

const SimulationCard: React.FC<SimulationCardProps> = ({ record }) => {
    return (
        <div className="bg-card-light rounded-xl p-5 shadow-custom border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:border-blue-200 transition-all cursor-pointer hover:-translate-y-1 hover:shadow-lg">
            <div className="flex flex-col gap-1">
                <span className="text-sm text-gray-500">{record.date}</span>
                <div className="flex items-center gap-3 mt-1">
                    <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded font-medium">
                        {record.category}
                    </span>
                    <h4 className="font-bold text-lg text-gray-900">{record.title}</h4>
                </div>
            </div>
            <div className="flex items-center gap-6 self-end sm:self-center">
                <CircularScore score={record.score} size={48} />
                <button className="text-gray-300 group-hover:text-primary transition-colors">
                    <Play className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

// ============================================
// 페이지네이션 컴포넌트
// ============================================

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex justify-center items-center mt-8 gap-4 text-sm">
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`transition-colors ${page === currentPage
                        ? 'font-bold text-gray-900 text-base'
                        : 'text-gray-400 hover:text-gray-600 text-xs'
                        }`}
                >
                    {page}
                </button>
            ))}
            <button className="text-gray-400 hover:text-gray-600 flex items-center justify-center ml-2">
                <Play className="w-4 h-4" />
            </button>
        </div>
    );
};

// ============================================
// 메인 컴포넌트
// ============================================

const MyPage: React.FC = () => {
    // 더미 데이터
    const userName = '홍길동';

    // 시뮬레이션 기록 더미 데이터
    const simulationRecords: SimulationRecord[] = [
        { id: 1, date: '2026년 01월 27일', category: '직장 상사', title: '업무 보고 이메일 보내기', score: 92 },
        { id: 2, date: '2026년 01월 27일', category: '직장 상사', title: '업무 보고 이메일 보내기', score: 92 },
        { id: 3, date: '2026년 01월 27일', category: '직장 상사', title: '업무 보고 이메일 보내기', score: 92 },
        { id: 4, date: '2026년 01월 27일', category: '직장 상사', title: '업무 보고 이메일 보내기', score: 92 },
        { id: 5, date: '2026년 01월 27일', category: '직장 상사', title: '업무 보고 이메일 보내기', score: 92 },
    ];

    const [currentPage, setCurrentPage] = useState(3);

    // 날짜 선택 관련 상태
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2026, 0, 1));
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);

    // 외부 클릭 시 팝업 닫기
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (datePickerRef.current && !datePickerRef.current.contains(e.target as Node)) {
                setIsDatePickerOpen(false);
            }
        };
        if (isDatePickerOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isDatePickerOpen]);

    // 날짜 포맷팅 함수
    const formatDate = (date: Date | undefined) => {
        if (!date) return '날짜 선택';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}.${month}.${day}`;
    };

    return (
        <div className="bg-background-light w-full h-full p-6 flex flex-col gap-8 overflow-y-auto font-sans rounded-[10px]">
            {/* 회원 정보 섹션 */}
            <section>
                <h3 className="text-lg font-bold mb-3 text-gray-900">회원 정보</h3>
                <div className="bg-card-light rounded-xl p-8 shadow-custom border border-gray-100 relative h-48 flex flex-col justify-center">
                    <div className="flex items-center gap-12">
                        <span className="text-gray-900 font-bold text-lg min-w-[3rem]">이름</span>
                        <span className="text-gray-600">{userName}</span>
                    </div>
                    {/* 편집 버튼 */}
                    <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors">
                        <Edit2 className="w-4 h-4" />
                    </button>
                </div>
            </section>

            {/* 내 시뮬레이션 기록 섹션 */}
            <section className="flex-1 flex flex-col">
                {/* 섹션 헤더 */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                    <h3 className="text-lg font-bold text-gray-900">내 시뮬레이션 기록</h3>
                    <div className="flex items-center gap-2">
                        {/* 날짜 선택 버튼 */}
                        <div ref={datePickerRef} className="relative">
                            <button
                                onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                                className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm flex items-center gap-2 hover:border-gray-300 transition-colors"
                            >
                                <CalendarIcon className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-700 font-medium">{formatDate(selectedDate)}</span>
                                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isDatePickerOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {/* 날짜 선택 팝업 */}
                            {isDatePickerOpen && (
                                <DatePickerPopup
                                    selected={selectedDate}
                                    onSelect={(date) => {
                                        setSelectedDate(date);
                                        // TODO: 선택된 날짜의 시뮬레이션 기록 조회
                                    }}
                                    onClose={() => setIsDatePickerOpen(false)}
                                />
                            )}
                        </div>
                        {/* 전체 버튼 */}
                        <button className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors">
                            전체
                        </button>
                    </div>
                </div>

                {/* 시뮬레이션 기록 리스트 */}
                <div className="space-y-3 flex-1">
                    {simulationRecords.map((record) => (
                        <SimulationCard key={record.id} record={record} />
                    ))}
                </div>

                {/* 페이지네이션 */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={5}
                    onPageChange={setCurrentPage}
                />
            </section>
        </div>
    );
};

export default MyPage;
