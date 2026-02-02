import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Calendar as CalendarIcon } from 'lucide-react';
import { DatePickerPopup } from "@/shared/ui/date-picker-popup";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { simulationApi } from "@/features/simulation/api/simulationApi";
import type { SimulationResultResponseDto } from "@/features/simulation/api/simulationApi";
import { SimulationCard, Pagination, UserInfoSection } from './components';

export const MyPage : React.FC = () =>{
    // 사용자 정보
    const userInfo = useAuthStore((state) => state.userInfo);
    const userName = userInfo?.name || '사용자';

    const [simulationRecords, setSimulationRecords] = useState<SimulationResultResponseDto[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // 날짜 선택 관련 상태
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);

    // 데이터 조회
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                if (!userInfo?.userId) {
                    console.error("No user ID found");
                    return;
                }

                const response = await simulationApi.getSimulationHistory(userInfo.userId);

                if (response && Array.isArray(response)) {
                    const startIndex = (currentPage - 1) * 5;
                    const endIndex = startIndex + 5;
                    const paginatedRecords = response.slice(startIndex, endIndex);
                    setSimulationRecords(paginatedRecords);
                    setTotalPages(Math.ceil(response.length / 5));
                }
            } catch (error) {
                console.error("Failed to fetch simulation history:", error);
            }
        };

        if (userInfo) {
            fetchHistory();
        }
    }, [currentPage, selectedDate, userInfo]);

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
            <UserInfoSection userName={userName} />

            {/* 내 시뮬레이션 기록 섹션 */}
            <section className="flex-1 flex flex-col mt-12">
                {/* 섹션 헤더 */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                  <h1 className="text-2xl font-bold text-gray-900">내 시뮬레이션 기록</h1>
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
                        <button
                            onClick={() => setSelectedDate(undefined)}
                            className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            전체
                        </button>
                    </div>
                </div>

                {/* 시뮬레이션 기록 리스트 */}
                <div className="flex-1 overflow-y-auto max-h-[420px] space-y-3 mt-4 p-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
                    {simulationRecords.map((record) => (
                        <SimulationCard key={record.simulAttemptId} record={record} />
                    ))}
                </div>

                {/* 페이지네이션 */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </section>
        </div>
    );
};

export default MyPage;
