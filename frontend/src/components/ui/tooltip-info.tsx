/**
 * ============================================
 * TooltipInfo.tsx - 정보 툴팁 컴포넌트
 * ============================================
 * 
 * @description shadcn/ui 스타일 기반 정보 툴팁 컴포넌트
 * 
 * 정보 아이콘(ℹ️) 클릭 시 표시되는 말풍선 형태의 툴팁
 * 학습 기록 페이지에서 "매너온도 정보" 표시에 사용
 * 
 * 주요 기능:
 * - 제목과 설명 텍스트 표시
 * - 닫기(X) 버튼
 * - 외부 클릭 시 자동 닫힘
 * - 페이드인 애니메이션
 * - 말풍선 화살표 (아래쪽)
 * 
 * 레이아웃 구조:
 * ┌─────────────────────────────────┐
 * │ 제목                        [X] │ ← 닫기 버튼
 * │                                 │
 * │ 설명 텍스트가 여기에           │
 * │ 표시됩니다.                     │
 * └────────▽────────────────────────┘
 *          ↑ 말풍선 화살표
 * 
 * 사용 예시:
 * <TooltipInfo
 *   title="매너온도 정보"
 *   description="매너온도는 이해력, 정확도..."
 *   isOpen={isTooltipOpen}
 *   onClose={() => setIsTooltipOpen(false)}
 *   className="bottom-full left-0 mb-2"  // 위치 조정
 * />
 */

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * TooltipInfoProps - 툴팁 컴포넌트 Props 타입
 * 
 * @property title - 툴팁 제목 (굵은 텍스트)
 * @property description - 툴팁 설명 텍스트
 * @property isOpen - 툴팁 표시 여부 (controlled)
 * @property onClose - 닫기 시 호출되는 콜백
 * @property className - 추가 CSS 클래스 (위치 조정에 사용)
 */
interface TooltipInfoProps {
    title: string
    description: string
    isOpen: boolean
    onClose: () => void
    className?: string
}

/**
 * TooltipInfo - 정보 툴팁 메인 컴포넌트
 * 
 * 절대 위치(absolute)로 부모 요소 기준 표시
 * isOpen이 false면 렌더링하지 않음
 */
function TooltipInfo({
    title,
    description,
    isOpen,
    onClose,
    className
}: TooltipInfoProps) {
    /**
     * 툴팁 DOM 참조
     * 외부 클릭 감지에 사용
     */
    const tooltipRef = React.useRef<HTMLDivElement>(null)

    /**
     * 외부 클릭 감지 이펙트
     * 
     * 작동 방식:
     * 1. isOpen이 true일 때만 이벤트 리스너 등록
     * 2. mousedown 이벤트 발생 시 클릭 위치 확인
     * 3. 클릭이 툴팁 외부면 onClose 호출
     * 4. 컴포넌트 언마운트 시 리스너 정리
     */
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            // 클릭된 요소가 툴팁 내부가 아닌 경우
            if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
                onClose()
            }
        }

        // 툴팁이 열려있을 때만 리스너 등록
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        // 클린업: 리스너 제거
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [isOpen, onClose])

    /**
     * 조건부 렌더링
     * isOpen이 false면 아무것도 렌더링하지 않음
     */
    if (!isOpen) return null

    return (
        <div
            ref={tooltipRef}
            className={cn(
                // 기본 스타일
                "absolute z-50",                    // 절대 위치, 높은 z-index
                "bg-white rounded-xl",              // 흰 배경, 둥근 모서리
                "shadow-lg border border-gray-200", // 그림자, 테두리
                "p-5 w-[320px]",                    // 패딩, 고정 너비
                // 애니메이션 (Tailwind CSS animate 플러그인)
                "animate-in fade-in-0 zoom-in-95 duration-200",
                // 위치 커스터마이징용 클래스
                className
            )}
        >
            {/* ============================================
                닫기 버튼 (오른쪽 상단)
                ============================================ */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="닫기"
            >
                <X className="w-4 h-4 text-gray-400" />
            </button>

            {/* ============================================
                제목
                pr-6으로 닫기 버튼과 겹치지 않게 여백 확보
                ============================================ */}
            <h3 className="text-lg font-bold text-gray-900 mb-3 pr-6">
                {title}
            </h3>

            {/* ============================================
                설명 텍스트
                leading-relaxed로 줄 간격 여유 있게
                ============================================ */}
            <p className="text-sm text-gray-600 leading-relaxed">
                {description}
            </p>

            {/* ============================================
                말풍선 화살표
                
                구현 방식:
                - 정사각형 div를 45도 회전
                - border-b, border-r로 두 변만 테두리
                - -bottom-2로 툴팁 아래로 튀어나오게
                - 배경색을 툴팁과 동일하게 (흰색)
                
                위치 조정:
                - left-3: 왼쪽에서 약간 떨어진 위치
                - 트리거 아이콘 위치에 맞게 조정 필요
                ============================================ */}
            <div className="absolute -bottom-2 left-3 w-4 h-4 bg-white border-b border-r border-gray-200 rotate-45" />
        </div>
    )
}

export { TooltipInfo }
