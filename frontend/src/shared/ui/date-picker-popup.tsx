/**
 * ============================================
 * DatePickerPopup.tsx - 날짜 선택 팝업 컴포넌트
 * ============================================
 *
 * @description shadcn/ui 기반 날짜 선택 팝업 컴포넌트
 * @see https://ui.shadcn.com/docs/components/calendar
 *
 * react-day-picker v9 기반의 팝업형 날짜 선택기
 * 사용자 분석 기록 페이지에서 특정 날짜를 선택하는 데 사용
 *
 * 주요 기능:
 * - 월 네비게이션 (이전/다음 달)
 * - 단일 날짜 선택 (single mode)
 * - 선택 시 자동 팝업 닫힘
 * - 월요일 시작 요일 표시 (weekStartsOn: 1)
 *
 * 레이아웃 구조:
 * ┌─────────────────────────────────┐
 * │  <  2026. 01  >                 │ ← 커스텀 헤더 (년월 + 네비게이션)
 * ├─────────────────────────────────┤
 * │ Mon Tue Wed Thu Fri Sat Sun    │ ← 요일 헤더
 * ├─────────────────────────────────┤
 * │  1   2   3   4   5   6   7     │
 * │  8   9  10  11  12  13  14     │ ← 달력 그리드
 * │ 15  16  17  18  19  20  21     │
 * │ ...                            │
 * └─────────────────────────────────┘
 *
 * 사용 예시:
 * <DatePickerPopup
 *   selected={selectedDate}
 *   onSelect={setSelectedDate}
 *   onClose={() => setIsOpen(false)}
 * />
 */

import * as React from "react"
import { DayPicker, DayButton } from "react-day-picker"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/shared/ui/button";

/**
 * DatePickerPopupProps - 날짜 선택 팝업 Props 타입
 *
 * @property selected - 현재 선택된 날짜
 * @property onSelect - 날짜 선택 시 호출되는 콜백
 * @property onClose - 팝업 닫힐 때 호출되는 콜백
 * @property className - 추가 CSS 클래스 (위치 조정 등에 사용)
 */
interface DatePickerPopupProps {
    selected?: Date
    onSelect?: (date: Date | undefined) => void
    onClose?: () => void
    className?: string
}

/**
 * DatePickerPopup - 날짜 선택 팝업 컴포넌트
 *
 * 절대 위치(absolute)로 부모 요소 기준 팝업 표시
 * 날짜 선택 시 onSelect 호출 후 자동으로 onClose 호출
 */
function DatePickerPopup({
    selected,
    onSelect,
    onClose,
    className
}: DatePickerPopupProps) {
    /**
     * 현재 표시 중인 월 상태
     * 선택된 날짜가 있으면 해당 월, 없으면 현재 월
     */
    const [month, setMonth] = React.useState<Date>(selected || new Date())

    /**
     * 날짜 선택 핸들러
     * 1. 외부 콜백으로 선택된 날짜 전달
     * 2. 팝업 닫기 콜백 호출
     */
    const handleSelect = (date: Date | undefined) => {
        onSelect?.(date)  // 선택된 날짜 전달
        onClose?.()       // 팝업 닫기
    }

    /**
     * 이전 달로 이동
     */
    const goToPreviousMonth = () => {
        setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))
    }

    /**
     * 다음 달로 이동
     */
    const goToNextMonth = () => {
        setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))
    }

    /**
     * 년월 포맷팅
     * @param date - 포맷할 날짜
     * @returns "2026. 01" 형식의 문자열
     */
    const formatCaption = (date: Date) => {
        const year = date.getFullYear()
        const monthNum = String(date.getMonth() + 1).padStart(2, '0')
        return `${year}. ${monthNum}`
    }

    return (
        <div className={cn(
            // 팝업 기본 스타일
            "absolute top-full right-0 mt-2",  // 부모 기준 아래쪽에 표시
            "bg-white rounded-xl shadow-lg",   // 흰 배경, 둥근 모서리, 그림자
            "border border-gray-200 p-4",      // 테두리, 패딩
            "z-50",                            // 다른 요소 위에 표시
            className                          // 위치 커스터마이징용
        )}>
            {/* ============================================
                커스텀 헤더: < 2026. 01 >
                기본 DayPicker 헤더 대신 직접 구현
                ============================================ */}
            <div className="flex justify-between items-center mb-3 px-1">
                {/* 이전 달 버튼 */}
                <button
                    type="button"
                    onClick={goToPreviousMonth}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="이전 달"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-500" />
                </button>

                {/* 년월 표시 */}
                <span className="text-lg font-semibold text-gray-800">
                    {formatCaption(month)}
                </span>

                {/* 다음 달 버튼 */}
                <button
                    type="button"
                    onClick={goToNextMonth}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="다음 달"
                >
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            {/* ============================================
                DayPicker - 날짜 그리드
                ============================================ */}
            <DayPicker
                mode="single"                    // 단일 날짜 선택 모드
                selected={selected}              // 현재 선택된 날짜
                onSelect={handleSelect}          // 날짜 선택 핸들러
                month={month}                    // 표시할 월
                onMonthChange={setMonth}         // 월 변경 핸들러
                weekStartsOn={1}                 // 월요일 시작 (0=일요일, 1=월요일)
                className="p-0 font-sans"
                classNames={{
                    // 전체 컨테이너
                    root: "w-full",
                    months: "flex flex-col",
                    month: "flex flex-col",
                    // 기본 캡션/네비게이션 숨김 (커스텀으로 대체)
                    month_caption: "hidden",
                    nav: "hidden",
                    // 달력 그리드
                    month_grid: "w-full border-collapse",
                    // 요일 헤더 스타일
                    weekdays: "flex",
                    weekday: "w-10 h-8 flex items-center justify-center text-gray-500 text-sm font-medium",
                    // 주(week) 행
                    week: "flex",
                    // 각 날짜 셀
                    day: "w-10 h-10 flex items-center justify-center",
                    day_button: "w-9 h-9 rounded-full text-sm font-normal text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-center",
                    // 선택된 날짜
                    selected: "!bg-gray-200 !text-gray-900 font-medium",
                    // 오늘 날짜
                    today: "font-bold text-primary",
                    // 현재 달 외의 날짜
                    outside: "text-gray-300",
                }}
                components={{
                    // 기본 컴포넌트를 빈 컴포넌트로 대체
                    MonthCaption: () => <></>,      // 월 캡션 숨김
                    Nav: () => <></>,               // 네비게이션 숨김
                    DayButton: DatePickerDayButton, // 커스텀 날짜 버튼
                }}
                formatters={{
                    /**
                     * 요일 이름 포맷터
                     * 월요일부터 시작하도록 요일 순서 조정
                     */
                    formatWeekdayName: (date: Date) => {
                        const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
                        // date.getDay()는 0=일요일이므로 월요일 시작으로 변환
                        return weekdays[date.getDay() === 0 ? 6 : date.getDay() - 1]
                    }
                }}
                disabled={{ after: new Date() }} // 오늘 이후 날짜 비활성화
            />
        </div>
    )
}

/**
 * DatePickerDayButton - 커스텀 날짜 버튼 컴포넌트
 *
 * 각 날짜 셀을 렌더링하는 컴포넌트
 * shadcn Button 컴포넌트를 기반으로 스타일 적용
 *
 * 스타일 규칙:
 * - 기본: 투명 배경, 회색 텍스트
 * - 호버: 연한 회색 배경
 * - 선택됨: 회색 배경, 진한 텍스트
 * - 오늘: 파란색 텍스트, 굵은 글씨
 * - 현재 달 외: 연한 회색 텍스트
 *
 * @param className - 추가 CSS 클래스
 * @param day - 날짜 정보 객체
 * @param modifiers - 날짜 상태 플래그들 (selected, today, outside 등)
 */
function DatePickerDayButton({
    className,
    day,
    modifiers,
    ...props
}: React.ComponentProps<typeof DayButton>) {
    const ref = React.useRef<HTMLButtonElement>(null)

    /**
     * 포커스 처리
     * modifiers.focused가 true이면 해당 버튼에 포커스
     * 키보드 네비게이션 지원
     */
    React.useEffect(() => {
        if (modifiers.focused) ref.current?.focus()
    }, [modifiers.focused])

    return (
        <Button
            ref={ref}
            variant="ghost"    // 투명 배경 버튼
            size="icon"        // 아이콘 사이즈 (정사각형)
            className={cn(
                // 기본 스타일
                "w-9 h-9 rounded-full text-sm font-normal text-gray-700",
                "hover:bg-gray-100 transition-colors",
                // 현재 달 외의 날짜 - 연한 색상
                modifiers.outside && "text-gray-300",
                // 선택된 날짜 - 회색 배경
                modifiers.selected && "!bg-gray-200 !text-gray-900 font-medium",
                // 오늘 날짜 (선택 안 됐을 때) - 파란색 텍스트
                modifiers.today && !modifiers.selected && "font-bold text-primary",
                // 비활성화된 날짜 - 클릭 불가 스타일
                modifiers.disabled && "text-gray-200 cursor-not-allowed hover:bg-transparent",
                className
            )}
            {...props}
        />
    )
}

export { DatePickerPopup }
