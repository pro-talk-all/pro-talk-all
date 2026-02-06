import { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Calendar as CalendarIcon } from 'lucide-react';
import { DatePickerPopup } from "@/shared/ui/date-picker-popup";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { simulationApi } from "@/features/simulation/api/simulationApi";
import type { SimulationResultResponseDto } from "@/features/simulation/api/simulationApi";
import { SimulationCard, UserInfoSection } from './components';
import { SimulationDetailModal } from './components/SimulationDetailModal';
import { useNavigate } from 'react-router-dom';

export default function MyPage() {
    // 사용자 정보 (Zustand Store에서 사용자 정보 가져오기 - 로그인 시 로드)
    const userInfo = useAuthStore((state) => state.userInfo);
    const navigate = useNavigate();

    const [selectedSimulAttemptId, setSelectedSimulAttemptId] = useState<string | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    // 기타 모달 상태
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const [allSimulationRecords, setAllSimulationRecords] = useState<SimulationResultResponseDto[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // 날짜 선택 관련 상태
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);

    const handleEditClick = () => setIsPasswordModalOpen(true);
    const handlePasswordConfirmed = () => setIsEditModalOpen(true);

    // 시뮬레이션 데이터 조회 (여기서 백엔드API 호출)
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                if (!userInfo?.userId) {
                    console.error("No user ID found");
                    return;
                }

                const response = await simulationApi.getSimulationHistory(userInfo.userId);
                setAllSimulationRecords(response || []);

            } catch (error) {
                console.error("Failed to fetch simulation history:", error);
            }
        };

        if (userInfo) {
            fetchHistory();
        }
    }, [currentPage, selectedDate, userInfo]);

    // 날짜 필터링 효과 (Derived State via useMemo)
    const filteredRecords = useMemo(() => {
        if (!selectedDate) return allSimulationRecords;

        return allSimulationRecords.filter(record => {
            if (!record.createdAt) return false;
            const recordDate = new Date(record.createdAt);

            return (
                recordDate.getFullYear() === selectedDate.getFullYear() &&
                recordDate.getMonth() === selectedDate.getMonth() &&
                recordDate.getDate() === selectedDate.getDate()
            );
        });
    }, [selectedDate, allSimulationRecords]);

    const handleCardClick = (simulAttemptId: string) => {
        setSelectedSimulAttemptId(simulAttemptId);
        setIsDetailModalOpen(true);
    };

    // 날짜 포맷팅 함수
    const formatDate = (date: Date | undefined) => {
        if (!date) return '날짜 선택';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}.${month}.${day}`;
    };

    if (!userInfo) return <div>로그인 정보가 없습니다.</div>;

    return (
        <div className="w-full">

            {/* 상단 타이틀 */}
            
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-p-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <h1 className="font-nexon text-2xl font-bold text-p-black">회원 정보</h1>
            </div>

            {/* 회원 정보 섹션 */}
            <UserInfoSection userInfo={userInfo} />

            {/* 내 시뮬레이션 기록 섹션 */}
            <section className="flex-1 min-h-0 flex flex-col mt-8">
                {/* 섹션 헤더 */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                    <h1 className="font-nexon text-2xl font-bold text-p-black">내 시뮬레이션 기록</h1>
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
                <div className="bg-p-white px-4 py-3 rounded-2xl shadow-sm border border-gray-200 flex-1 min-h-0 overflow-hidden">
                    <div className="h-full overflow-y-auto space-y-3 px-2 pt-2 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:display-none">
                        {filteredRecords.length > 0 ? (
                            filteredRecords.map((record) => (
                                <SimulationCard
                                    key={record.simulAttemptId}
                                    record={record}
                                    onClick={() => handleCardClick(record.simulAttemptId)}
                                />
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-8 gap-4">
                                <p className="text-center text-gray-500">
                                    {selectedDate ? "해당 날짜의 기록이 없습니다." : "시뮬레이션 기록이 없습니다."}
                                </p>
                                <button
                                    onClick={() => navigate('/app/simulation')}
                                    className="px-6 py-3 bg-p-blue-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
                                >
                                    시뮬레이션 하러가기
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                {/* 시뮬레이션 기록 리스트 */}

            </section>

            {/* 상세 모달 */}
            {isDetailModalOpen && selectedSimulAttemptId && (
                <SimulationDetailModal
                    simulAttemptId={selectedSimulAttemptId}
                    onClose={() => setIsDetailModalOpen(false)}
                />
            )}
        </div>
    );
};
