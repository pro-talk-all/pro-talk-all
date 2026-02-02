import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

// ============================================
// YearlyCalendar - GitHub 스타일 반기별 잔디 캘린더
// ============================================
/**
 * @description GitHub Contribution Graph 스타일의 학습 기록 캘린더 컴포넌트
 * 
 * @features
 * - 6개월(상반기 H1 / 하반기 H2) 단위로 표시
 * - 가로: 주(Week) 단위로 나열 (약 26주)
 * - 세로: 요일 (Sun ~ Sat, 표시는 Mon, Wed, Fri만)
 * - 학습한 날짜는 파란색 블록으로 표시
 * - 오늘 날짜는 파란색 테두리(ring)로 강조
 * - 좌/우 화살표로 반기 단위 네비게이션
 * 
 * @usage
 * <YearlyCalendar 
 *   year={2026} 
 *   studiedDates={[new Date('2026-01-15'), new Date('2026-01-20')]}
 *   onYearChange={(year) => console.log(year)}
 * />
 */

// ============================================
// 타입 정의
// ============================================

interface YearlyCalendarProps {
    /** 표시할 연도 (기본값: 현재 연도) */
    year?: number;
    /** 학습한 날짜 배열 - 이 날짜들은 파란색으로 표시됨 */
    studiedDates?: Date[];
    /** 연도 변경 시 호출되는 콜백 함수 */
    onYearChange?: (year: number) => void;
    /** 추가 CSS 클래스 */
    className?: string;
}

// ============================================
// 유틸리티 함수
// ============================================

/**
 * 특정 날짜가 학습일인지 확인
 * @param date - 확인할 날짜
 * @param studiedDates - 학습일 배열
 * @returns 학습일이면 true
 */
const isStudiedDate = (date: Date, studiedDates: Date[]) => {
    return studiedDates.some(d =>
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
    );
};

/**
 * 특정 날짜가 오늘인지 확인
 * @param date - 확인할 날짜
 * @returns 오늘이면 true
 */
const isToday = (date: Date) => {
    const today = new Date();
    return date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        today.getDate() === date.getDate();
};

/**
 * 해당 반기(6개월)의 모든 주(Week)를 계산하여 2차원 배열로 반환
 * 
 * @param year - 연도
 * @param isFirstHalf - true면 상반기(1~6월), false면 하반기(7~12월)
 * @returns Date[][] - 주 단위로 그룹화된 날짜 배열
 *          weeks[0] = [일, 월, 화, 수, 목, 금, 토] (첫 번째 주)
 *          weeks[1] = [일, 월, 화, 수, 목, 금, 토] (두 번째 주)
 *          ...
 */
const getWeeksInHalf = (year: number, isFirstHalf: boolean) => {
    const weeks: Date[][] = [];

    // 상반기: 1월(0) ~ 6월(5), 하반기: 7월(6) ~ 12월(11)
    const startMonth = isFirstHalf ? 0 : 6;
    const endMonth = isFirstHalf ? 5 : 11;

    // 반기 시작일
    const startDate = new Date(year, startMonth, 1);

    // 첫 번째 일요일 찾기 (GitHub 스타일은 일요일부터 시작)
    const firstSunday = new Date(startDate);
    firstSunday.setDate(startDate.getDate() - startDate.getDay());

    let currentDate = new Date(firstSunday);

    // 반기가 끝날 때까지 주 단위로 반복
    while (true) {
        const week: Date[] = [];

        // 일요일부터 토요일까지 7일 추가
        for (let i = 0; i < 7; i++) {
            week.push(new Date(currentDate));
            currentDate.setDate(currentDate.getDate() + 1);
        }
        weeks.push(week);

        // 종료 조건: 현재 월이 반기를 넘어가면 중단
        if (currentDate.getMonth() > endMonth && currentDate.getFullYear() === year) break;
        if (currentDate.getFullYear() > year) break;
        if (!isFirstHalf && currentDate.getMonth() < 6 && currentDate.getFullYear() > year) break;
    }

    return weeks;
};

// ============================================
// 스타일 상수
// ============================================

/** 블록(셀) 기본 크기 - 데스크탑 */
const BLOCK_SIZE_DESKTOP = 16; // px
const BLOCK_MARGIN_DESKTOP = 4; // px

/** 블록(셀) 작은 크기 - 모바일/태블릿 */
const BLOCK_SIZE_MOBILE = 10; // px
const BLOCK_MARGIN_MOBILE = 2; // px

/** 블록 모서리 둥글기 - 5px로 둥근 사각형 */
const BLOCK_RADIUS = 5; // px

// ============================================
// 메인 컴포넌트
// ============================================

function YearlyCalendar({
    year: propYear,
    studiedDates = [],
    onYearChange,
    className = ""
}: YearlyCalendarProps) {
    // 현재 날짜 기준으로 초기값 설정
    const currentDate = new Date();

    // 반응형 크기 상태
    const [isSmallScreen, setIsSmallScreen] = React.useState(false);

    // 화면 크기 감지
    React.useEffect(() => {
        const checkScreenSize = () => {
            setIsSmallScreen(window.innerWidth < 1024);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    // 현재 화면 크기에 맞는 블록 크기
    const BLOCK_SIZE = isSmallScreen ? BLOCK_SIZE_MOBILE : BLOCK_SIZE_DESKTOP;
    const BLOCK_MARGIN = isSmallScreen ? BLOCK_MARGIN_MOBILE : BLOCK_MARGIN_DESKTOP;

    /** 현재 표시 중인 연도 */
    const [year, setYear] = React.useState(propYear || currentDate.getFullYear());

    /** 상반기(true) / 하반기(false) 상태 */
    const [isFirstHalf, setIsFirstHalf] = React.useState(currentDate.getMonth() < 6);

    /**
     * 반기 네비게이션 핸들러
     * - prev: 이전 반기로 이동 (H1 → 전년도 H2, H2 → H1)
     * - next: 다음 반기로 이동 (H1 → H2, H2 → 다음 연도 H1)
     */
    const handlePeriodChange = (direction: 'prev' | 'next') => {
        if (direction === 'prev') {
            if (isFirstHalf) {
                // 상반기 → 전년도 하반기
                setYear(year - 1);
                setIsFirstHalf(false);
            } else {
                // 하반기 → 같은 해 상반기
                setIsFirstHalf(true);
            }
        } else {
            if (isFirstHalf) {
                // 상반기 → 같은 해 하반기
                setIsFirstHalf(false);
            } else {
                // 하반기 → 다음 연도 상반기
                setYear(year + 1);
                setIsFirstHalf(true);
            }
        }
        // 연도 변경 콜백 호출
        onYearChange?.(year);
    };

    // ============================================
    // 메모이제이션된 계산값
    // ============================================

    /** 현재 반기의 모든 주 데이터 */
    const weeks = React.useMemo(() => getWeeksInHalf(year, isFirstHalf), [year, isFirstHalf]);

    /**
     * 월 라벨 위치 계산
     * 각 월이 시작되는 열(column) 위치를 계산하여 월 이름 표시에 사용
     */
    const monthLabels = React.useMemo(() => {
        const labels: { month: string; colStart: number }[] = [];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const startMonth = isFirstHalf ? 0 : 6;
        const endMonth = isFirstHalf ? 5 : 11;
        let lastMonth = -1;

        weeks.forEach((week, index) => {
            // 주의 중간(수요일)을 기준으로 월 판단
            const midWeekDay = week[3];
            const monthIndex = midWeekDay.getMonth();

            // 새로운 월이 시작되면 라벨 추가
            if (midWeekDay.getFullYear() === year &&
                monthIndex >= startMonth &&
                monthIndex <= endMonth &&
                monthIndex !== lastMonth) {
                labels.push({
                    month: months[monthIndex],
                    colStart: index
                });
                lastMonth = monthIndex;
            }
        });

        return labels;
    }, [weeks, year, isFirstHalf]);

    /**
     * 특정 날짜가 현재 표시 중인 반기에 속하는지 확인
     * 반기 범위를 벗어난 날짜는 투명하게 처리
     */
    const isInHalf = (date: Date) => {
        if (date.getFullYear() !== year) return false;
        const month = date.getMonth();
        if (isFirstHalf) return month >= 0 && month <= 5;  // 1~6월
        return month >= 6 && month <= 11;  // 7~12월
    };

    /** 셀 하나의 전체 크기 (블록 + 마진) */
    const cellUnit = BLOCK_SIZE + BLOCK_MARGIN;

    // ============================================
    // 렌더링
    // ============================================

    return (
        <div className={`w-full h-full flex flex-col ${className}`}>

            {/* ========== 헤더: 반기 네비게이션 ========== */}
            {/* 좌측 상단에 배치, < H1 2026 > 형태로 표시 */}
            <div className="flex items-center gap-2 mb-3">
                {/* 이전 반기 버튼 */}
                <button
                    type="button"
                    onClick={() => handlePeriodChange('prev')}
                    className="p-1 rounded hover:bg-gray-200 transition-colors"
                    aria-label="이전 반기"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>

                {/* 반기 표시 (H1 2026 = 2026년 상반기) */}
                <span className="text-gray-900 text-xl font-bold">
                    {isFirstHalf ? 'H1' : 'H2'} {year}
                </span>

                {/* 다음 반기 버튼 */}
                <button
                    type="button"
                    onClick={() => handlePeriodChange('next')}
                    className="p-1 rounded hover:bg-gray-200 transition-colors"
                    aria-label="다음 반기"
                >
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
            </div>

            {/* ========== 캘린더 그리드 영역 ========== */}
            <div className="flex-1 flex items-start justify-center overflow-hidden">
                <div className="flex flex-col">

                    {/* ===== 월 라벨 행 (Jan, Feb, Mar, ...) ===== */}
                    <div className="flex mb-2" style={{ marginLeft: `${40}px` }}>
                        {monthLabels.map((label, idx) => {
                            // 다음 월까지의 너비 계산
                            const nextLabel = monthLabels[idx + 1];
                            const width = nextLabel
                                ? (nextLabel.colStart - label.colStart) * cellUnit
                                : cellUnit * 5; // 마지막 월은 약 5주 너비

                            return (
                                <span
                                    key={idx}
                                    className="text-sm text-gray-500 font-semibold"
                                    style={{
                                        width: `${width}px`,
                                        // 첫 번째 월만 시작 위치 조정
                                        marginLeft: idx === 0 ? `${label.colStart * cellUnit}px` : 0
                                    }}
                                >
                                    {label.month}
                                </span>
                            );
                        })}
                    </div>

                    {/* ===== 메인 그리드: 요일 라벨 + 날짜 셀 ===== */}
                    <div className="flex">

                        {/* ----- 요일 라벨 열 (Mon, Wed, Fri) ----- */}
                        {/* GitHub 스타일로 Mon, Wed, Fri만 표시 */}
                        <div className="flex flex-col mr-2 w-8" style={{ gap: `${BLOCK_MARGIN}px` }}>
                            <div style={{ height: `${BLOCK_SIZE}px` }}></div>  {/* Sun - 빈칸 */}
                            <span className="text-sm text-gray-400 flex items-center" style={{ height: `${BLOCK_SIZE}px` }}>Mon</span>
                            <div style={{ height: `${BLOCK_SIZE}px` }}></div>  {/* Tue - 빈칸 */}
                            <span className="text-sm text-gray-400 flex items-center" style={{ height: `${BLOCK_SIZE}px` }}>Wed</span>
                            <div style={{ height: `${BLOCK_SIZE}px` }}></div>  {/* Thu - 빈칸 */}
                            <span className="text-sm text-gray-400 flex items-center" style={{ height: `${BLOCK_SIZE}px` }}>Fri</span>
                            <div style={{ height: `${BLOCK_SIZE}px` }}></div>  {/* Sat - 빈칸 */}
                        </div>

                        {/* ----- 날짜 셀 그리드 ----- */}
                        {/* 주(Week) 단위로 세로 열을 생성, 각 열에 7일(일~토) 배치 */}
                        <div className="flex" style={{ gap: `${BLOCK_MARGIN}px` }}>
                            {weeks.map((week, weekIdx) => (
                                // 각 주(Week)를 세로 열로 렌더링
                                <div key={weekIdx} className="flex flex-col" style={{ gap: `${BLOCK_MARGIN}px` }}>
                                    {week.map((date, dayIdx) => {
                                        // 날짜별 상태 계산
                                        const inHalf = isInHalf(date);     // 현재 반기에 속하는지
                                        const studied = isStudiedDate(date, studiedDates);  // 학습일인지
                                        const today = isToday(date);        // 오늘인지

                                        return (
                                            <div
                                                key={dayIdx}
                                                className={`
                                                    transition-colors cursor-default
                                                    ${!inHalf ? 'opacity-0' : ''}
                                                    ${inHalf && !studied ? 'bg-[#E8EAF0]' : ''}
                                                    ${inHalf && studied ? 'bg-[#93B4F5]' : ''}
                                                    ${inHalf && today ? 'ring-2 ring-[#3A78E9] ring-offset-1' : ''}
                                                `}
                                                style={{
                                                    width: `${BLOCK_SIZE}px`,
                                                    height: `${BLOCK_SIZE}px`,
                                                    borderRadius: `${BLOCK_RADIUS}px`
                                                }}
                                                // 마우스 호버 시 날짜 표시
                                                title={inHalf ? `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}` : ''}
                                            />
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ========== 범례 (Legend): Less ... More ========== */}
            {/* 우측 하단에 배치, 학습량에 따른 색상 단계 표시 */}
            <div className="flex items-center justify-end gap-2 mt-3">
                <span className="text-sm text-gray-400">Less</span>
                {/* 색상 단계: 연한 회색 → 진한 파란색 */}
                <div style={{ width: `${BLOCK_SIZE}px`, height: `${BLOCK_SIZE}px`, borderRadius: `${BLOCK_RADIUS}px` }} className="bg-[#E8EAF0]"></div>
                <div style={{ width: `${BLOCK_SIZE}px`, height: `${BLOCK_SIZE}px`, borderRadius: `${BLOCK_RADIUS}px` }} className="bg-[#C5D5F5]"></div>
                <div style={{ width: `${BLOCK_SIZE}px`, height: `${BLOCK_SIZE}px`, borderRadius: `${BLOCK_RADIUS}px` }} className="bg-[#93B4F5]"></div>
                <div style={{ width: `${BLOCK_SIZE}px`, height: `${BLOCK_SIZE}px`, borderRadius: `${BLOCK_RADIUS}px` }} className="bg-[#5A8DEF]"></div>
                <div style={{ width: `${BLOCK_SIZE}px`, height: `${BLOCK_SIZE}px`, borderRadius: `${BLOCK_RADIUS}px` }} className="bg-[#3A78E9]"></div>
                <span className="text-sm text-gray-400">More</span>
            </div>
        </div>
    );
}

export { YearlyCalendar }
