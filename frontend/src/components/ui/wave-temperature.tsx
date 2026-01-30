import React from 'react';
import Wave from 'react-wavify';

// ============================================
// WaveTemperature - 물결 파도 온도 시각화 컴포넌트
// ============================================
/**
 * @description 매너 온도를 시각적으로 표현하는 애니메이션 파도 컴포넌트
 * 
 * @features
 * - 온도에 따라 물 높이가 변화 (5도 단위로 세밀한 조절)
 * - 온도 구간별로 파도 색상 변화 (파랑 → 보라 → 민트)
 * - 두 겹의 파도 레이어로 자연스러운 물결 효과
 * - CSS transition으로 부드러운 높이 변화 애니메이션
 * 
 * @usage
 * <WaveTemperature temperature={41} className="absolute inset-0" />
 * 
 * @dependencies
 * - react-wavify: 파도 애니메이션 라이브러리
 */

// ============================================
// 타입 정의
// ============================================

interface WaveTemperatureProps {
    /** 온도 값 (0-99 범위, 매너온도 기준) */
    temperature: number;
    /** 추가 CSS 클래스 */
    className?: string;
}

// ============================================
// 온도 구간별 색상 계산
// ============================================

/**
 * 온도에 따른 파도 색상 반환
 * 
 * @param temp - 온도 값 (0-99)
 * @returns 두 겹의 파도에 적용할 RGBA 색상
 * 
 * @colorScheme
 * - 0~33도 (차가움):  파란색 계열 - rgba(147, 197, 253) / rgba(96, 165, 250)
 * - 34~66도 (보통):   보라색 계열 - rgba(165, 180, 252) / rgba(129, 140, 248)  
 * - 67~99도 (따뜻함): 민트색 계열 - rgba(45, 212, 191) / rgba(20, 184, 166)
 */
const getTemperatureColors = (temp: number) => {
    // 차가운 온도 (0~33도): 파란색 계열
    if (temp <= 33) {
        return {
            wave1: 'rgba(147, 197, 253, 0.5)',  // 연한 파랑 (뒤쪽 파도)
            wave2: 'rgba(96, 165, 250, 0.6)',   // 진한 파랑 (앞쪽 파도)
        };
    }
    // 보통 온도 (34~66도): 보라색 계열
    else if (temp <= 66) {
        return {
            wave1: 'rgba(165, 180, 252, 0.5)',  // 연한 보라 (뒤쪽 파도)
            wave2: 'rgba(129, 140, 248, 0.6)',  // 진한 보라 (앞쪽 파도)
        };
    }
    // 따뜻한 온도 (67~99도): 민트/청록색 계열
    else {
        return {
            wave1: 'rgba(45, 212, 191, 0.5)',   // 연한 민트 (뒤쪽 파도)
            wave2: 'rgba(20, 184, 166, 0.6)',   // 진한 민트 (앞쪽 파도)
        };
    }
};

// ============================================
// 메인 컴포넌트
// ============================================

export const WaveTemperature: React.FC<WaveTemperatureProps> = ({
    temperature,
    className = '',
}) => {
    // ========================================
    // 물 높이 계산 (5도 단위로 세밀하게)
    // ========================================
    /**
     * 물 높이 계산 로직:
     * 1. 온도를 5도 단위로 내림 (예: 41도 → 40도, 23도 → 20도)
     * 2. 0도일 때 5%, 95도일 때 85%가 되도록 선형 보간
     * 
     * @formula waterHeight = (tempStep / 95) * 80 + 5
     * 
     * @examples
     * - 0도  → 5%
     * - 5도  → 약 9%
     * - 10도 → 약 13%
     * - 40도 → 약 39%
     * - 95도 → 85%
     */
    const tempStep = Math.floor(temperature / 5) * 5; // 5도 단위로 반올림
    const waterHeight = Math.max(5, Math.min(85, (tempStep / 95) * 80 + 5));

    // 온도에 따른 색상 가져오기
    const colors = getTemperatureColors(temperature);

    return (
        // ========================================
        // 컨테이너: 전체 영역을 덮는 오버레이
        // ========================================
        <div
            className={className}
            style={{
                position: 'absolute',
                inset: 0,                    // top, right, bottom, left 모두 0
                overflow: 'hidden',          // 파도가 컨테이너 밖으로 넘치지 않도록
                borderRadius: '10px',        // 카드와 동일한 둥근 모서리
                pointerEvents: 'none',       // 클릭 이벤트가 아래 요소로 통과하도록
            }}
        >
            {/* ========================================
                물 영역: 온도에 따라 높이가 변하는 물 컨테이너
                ======================================== */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,                   // 아래에서부터 채워짐
                    left: 0,
                    right: 0,
                    height: `${waterHeight}%`,   // 온도에 따른 동적 높이
                    transition: 'height 1s ease-out',  // 부드러운 높이 변화 애니메이션
                }}
            >
                {/* ===== 파도 1 - 뒤쪽 레이어 ===== */}
                {/* 더 느리고, 더 큰 진폭으로 배경 역할 */}
                <Wave
                    fill={colors.wave1}          // 연한 색상
                    paused={false}               // 애니메이션 활성화
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                    }}
                    options={{
                        height: 20,              // 파도 기본 높이 (px)
                        amplitude: 15,           // 파도 진폭 - 출렁임의 크기
                        speed: 0.15,             // 파도 속도 - 느린 배경 파도
                        points: 4,               // 파도 곡선의 포인트 수
                    }}
                />

                {/* ===== 파도 2 - 앞쪽 레이어 ===== */}
                {/* 더 빠르고, 더 작은 진폭으로 전경 역할 */}
                <Wave
                    fill={colors.wave2}          // 진한 색상
                    paused={false}               // 애니메이션 활성화
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                    }}
                    options={{
                        height: 15,              // 파도 기본 높이 (px)
                        amplitude: 12,           // 파도 진폭 - 뒤쪽보다 작음
                        speed: 0.2,              // 파도 속도 - 빠른 전경 파도
                        points: 3,               // 파도 곡선의 포인트 수 - 더 부드러운 곡선
                    }}
                />
            </div>
        </div>
    );
};

export default WaveTemperature;
