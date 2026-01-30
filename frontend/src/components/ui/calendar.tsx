/**
 * ============================================
 * Calendar.tsx - 커스텀 캘린더 컴포넌트
 * (월단위표시)
 * <<이전 버전입니다 사용x>>
 * ============================================
 * 
 * @description shadcn/ui 기반 커스텀 캘린더 컴포넌트
 * @see https://ui.shadcn.com/docs/components/calendar
 * react-day-picker v9 기반의 커스텀 캘린더 컴포넌트
 * 학습 기록 페이지에서 학습한 날짜를 색상으로 표시하는 데 사용
 * 
 * 주요 기능:
 * - 월 네비게이션 (이전/다음 달)
 * - 학습한 날짜 파란색 표시 (studied modifier)
 * - 선택된 날짜 강조
 * - 현재 달 외의 날짜 숨김
 * 
 * 레이아웃 구조:
 * ┌─────────────────────────────────────────┐
 * │ 2026          Sun Mon Tue Wed Thu Fri Sat│
 * │ < 1월 >       ┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐┌──┐│
 * │               │  ││  ││  ││  ││  ││  ││  ││
 * │               └──┘└──┘└──┘└──┘└──┘└──┘└──┘│
 * │               ...                        │
 * └─────────────────────────────────────────┘
 */

import * as React from "react"
import { DayButton, DayPicker } from "react-day-picker"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * CalendarProps - 캘린더 컴포넌트 Props 타입
 * 
 * DayPicker의 모든 props를 상속받고, onMonthChange 콜백 추가
 * - onMonthChange: 월이 변경될 때 호출되는 콜백 함수
 */
type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  onMonthChange?: (month: Date) => void;
}

/**
 * Calendar - 메인 캘린더 컴포넌트
 * 
 * @param className - 추가 CSS 클래스
 * @param classNames - DayPicker 내부 요소별 CSS 클래스
 * @param showOutsideDays - 이전/다음 달 날짜 표시 여부 (기본: true, 하지만 opacity-0으로 숨김)
 * @param components - 커스텀 컴포넌트 오버라이드
 * @param month - 외부에서 제어하는 현재 월 (controlled mode)
 * @param onMonthChange - 월 변경 콜백
 * @param props - DayPicker에 전달되는 나머지 props
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components,
  month,
  onMonthChange,
  ...props
}: CalendarProps) {

  /**
   * 내부 월 상태 관리
   * - 외부에서 month prop이 제공되면 controlled mode
   * - 아니면 내부 상태로 uncontrolled mode
   */
  const [internalMonth, setInternalMonth] = React.useState<Date>(month || new Date())

  /**
   * 현재 표시 중인 월
   * 외부 month prop이 있으면 그것을 사용, 없으면 내부 상태 사용
   */
  const currentMonth = month || internalMonth

  /**
   * 월 변경 핸들러
   * 내부 상태 업데이트 + 외부 콜백 호출
   */
  const handleMonthChange = (newMonth: Date) => {
    setInternalMonth(newMonth)
    onMonthChange?.(newMonth)  // 옵셔널 체이닝으로 콜백이 있을 때만 호출
  }

  /**
   * 이전 달로 이동
   * 현재 월에서 1개월 빼기
   */
  const goToPreviousMonth = () => {
    const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    handleMonthChange(prevMonth)
  }

  /**
   * 다음 달로 이동
   * 현재 월에서 1개월 더하기
   */
  const goToNextMonth = () => {
    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    handleMonthChange(nextMonth)
  }

  return (
    <div className="w-full">
      {/* ============================================
          상단 헤더 영역
          - 왼쪽: 년도 + 월 네비게이션
          - 오른쪽: 요일 헤더 (Sun-Sat)
          ============================================ */}
      <div className="flex items-end mb-3 w-full">

        {/* 왼쪽: 년도/월 + 네비게이션 버튼 */}
        <div className="flex flex-col items-center w-[90px] shrink-0">
          {/* 년도 표시 */}
          <span className="text-gray-400 text-xs font-normal leading-tight">
            {currentMonth.getFullYear()}
          </span>

          {/* 월 네비게이션: < 1월 > */}
          <div className="flex items-center gap-0.5">
            {/* 이전 달 버튼 */}
            <button
              type="button"
              onClick={goToPreviousMonth}
              className="p-0.5 rounded hover:bg-gray-200 transition-colors"
              aria-label="이전 달"
            >
              <ChevronLeft className="w-4 h-4 text-gray-400" />
            </button>

            {/* 현재 월 표시 */}
            <span className="text-gray-900 text-xl font-bold leading-tight whitespace-nowrap">
              {currentMonth.getMonth() + 1}월
            </span>

            {/* 다음 달 버튼 */}
            <button
              type="button"
              onClick={goToNextMonth}
              className="p-0.5 rounded hover:bg-gray-200 transition-colors"
              aria-label="다음 달"
            >
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* 오른쪽: 요일 헤더 (날짜 그리드와 정렬되어야 함) */}
        <div className="flex flex-1 ml-1 justify-start gap-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <span key={day} className="w-[35px] text-center text-gray-400 font-medium text-xs">
              {day}
            </span>
          ))}
        </div>
      </div>

      {/* ============================================
          캘린더 본체 영역
          - 왼쪽: 빈 공간 (년도/월 영역과 정렬)
          - 오른쪽: 날짜 그리드 (DayPicker)
          ============================================ */}
      <div className="flex w-full">
        {/* 왼쪽 빈 공간 - 년도/월 영역과 동일한 너비 */}
        <div className="w-[90px] shrink-0" />

        {/* 오른쪽: 달력 날짜 그리드 */}
        <div className="flex-1 ml-1">
          <DayPicker
            showOutsideDays={showOutsideDays}
            month={currentMonth}
            onMonthChange={handleMonthChange}
            className={cn("p-0 font-sans w-full", className)}
            classNames={{
              // 전체 캘린더 컨테이너
              root: "w-full",
              // 월 컨테이너들
              months: "flex flex-col w-full",
              month: "flex flex-col w-full",
              // 기본 캡션/네비게이션 숨김 (커스텀으로 대체)
              month_caption: "hidden",
              caption_label: "hidden",
              nav: "hidden",
              // 날짜 그리드
              month_grid: "w-full border-collapse",
              // 기본 요일 헤더 숨김 (커스텀으로 대체)
              weekdays: "hidden",
              weekday: "hidden",
              // 주(week) 행 스타일
              week: "flex w-full justify-start gap-1",
              // 각 날짜 셀
              day: "w-[35px] p-px flex justify-center items-center",
              day_button: "",
              // 현재 달 외의 날짜
              outside: "opacity-0 pointer-events-none",
              ...classNames,  // 외부에서 전달된 classNames로 오버라이드 가능
            }}
            components={{
              // 기본 컴포넌트들을 빈 컴포넌트로 대체 (커스텀 UI 사용)
              MonthCaption: () => <></>,   // 월 캡션 숨김
              Weekdays: () => <></>,       // 요일 헤더 숨김
              Nav: () => <></>,            // 네비게이션 숨김
              DayButton: CalendarDayButton, // 커스텀 날짜 버튼 사용
              ...components,  // 외부에서 전달된 components로 오버라이드 가능
            }}
            {...props}
          />
        </div>
      </div>
    </div>
  )
}

/**
 * CalendarDayButton - 커스텀 날짜 버튼 컴포넌트
 * 
 * 각 날짜 셀을 렌더링하는 컴포넌트
 * 학습 상태(studied modifier)에 따라 다른 색상 적용
 * 
 * 색상 규칙:
 * - 기본: 회색 (#E8EAF0)
 * - 학습함: 연한 파란색 (#93B4F5)
 * - 학습함 + 선택됨: 진한 파란색 (#3A78E9)
 * - 오늘 (미학습): 진한 회색
 * 
 * @param className - 추가 CSS 클래스
 * @param day - 날짜 정보 객체
 * @param modifiers - 날짜 상태 플래그들 (selected, today, outside, studied 등)
 */
function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const ref = React.useRef<HTMLButtonElement>(null)

  /**
   * 포커스 처리
   * modifiers.focused가 true이면 해당 버튼에 포커스
   */
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  /**
   * 학습 상태에 따른 스타일 반환
   * 
   * modifiers.studied: 해당 날짜에 학습 기록이 있는지 여부
   * (LearningRecord.tsx에서 studiedDates를 modifiers로 전달)
   */
  const getStudiedStyle = () => {
    if (modifiers.studied) {
      // 학습한 날짜는 파란색 계열로 표시
      if (modifiers.selected) {
        // 선택된 학습일 - 진한 파란색
        return "bg-[#3A78E9] text-white hover:bg-[#2563EB]"
      }
      // 일반 학습일 - 연한 파란색
      return "bg-[#93B4F5] text-white hover:bg-[#7DA5F0]"
    }
    return ""  // 학습 안 한 날짜는 기본 스타일 유지
  }

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      className={cn(
        // 기본 스타일 - 둥근 모서리, 고정 크기, 트랜지션 효과
        "w-[35px] h-[35px] p-0 text-transparent font-normal rounded-[8px] transition-all duration-200",
        // 기본 배경색 - 회색 둥근 사각형
        "bg-[#E8EAF0] hover:bg-gray-300 border-0",
        // 현재 달 외의 날짜는 숨김 (투명 + 클릭 불가)
        modifiers.outside && "opacity-0 pointer-events-none",
        // 오늘 날짜 (학습 안 했고 선택도 안 됐을 때) - 조금 더 진한 회색
        modifiers.today && !modifiers.selected && !modifiers.studied && "bg-gray-300",
        // 학습 상태에 따른 파란색 스타일
        getStudiedStyle(),
        // 선택됨 (학습 기록 없는 경우) - 진한 파란색
        modifiers.selected && !modifiers.studied && "bg-[#3A78E9]",
        className
      )}
      {...props}
    >
      {/* 
        날짜 숫자 숨김
        디자인에 따라 색상만 표시하고 숫자는 표시하지 않음
        숫자를 표시하려면 여기에 {day.date.getDate()} 추가
      */}
    </Button>
  )
}

export { Calendar }
