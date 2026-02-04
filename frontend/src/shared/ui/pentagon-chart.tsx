import React from 'react';

// ============================================
// 5각형 레이더 차트 컴포넌트
// ============================================

export interface PentagonChartProps {
    /** 0-100 사이의 값 5개 (이해력, 정확도, 공적 매너, 표현력, 명확도 순) */
    data: number[];
    /** 각 축의 라벨 5개 */
    labels: string[];
    /** 추가 클래스 */
    className?: string;
}

export function PentagonChart({ data, labels, className = '' }: PentagonChartProps) {
    const centerX = 150;
    const centerY = 150;
    const maxRadius = 100;
    const levels = 4;

    // 오각형 꼭지점 계산 (상단부터 시계방향)
    const getPoint = (index: number, radius: number) => {
        const angle = (Math.PI * 2 * index) / 5 - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        return { x, y };
    };

    // 그리드 라인 생성
    const gridLines: React.ReactElement[] = [];
    for (let level = 1; level <= levels; level++) {
        const radius = (maxRadius / levels) * level;
        const points: string[] = [];
        for (let i = 0; i < 5; i++) {
            const { x, y } = getPoint(i, radius);
            points.push(`${x},${y}`);
        }
        gridLines.push(
            <polygon
                key={level}
                points={points.join(' ')}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray={level < levels ? "4,4" : "none"}
            />
        );
    }

    // 축 라인 생성
    const axisLines: React.ReactElement[] = [];
    for (let i = 0; i < 5; i++) {
        const { x, y } = getPoint(i, maxRadius);
        axisLines.push(
            <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray="4,4"
            />
        );
    }

    // 데이터가 없으면 빈 차트 반환
    if (!data || data.length === 0 || !labels || labels.length === 0) {
        return (
            <svg viewBox="0 0 300 300" className={`w-full h-full max-h-[300px] mx-auto ${className}`}>
                {gridLines}
                {axisLines}
            </svg>
        );
    }

    // 데이터 영역 생성
    const dataPoints = data.map((value, index) => {
        const radius = (value / 100) * maxRadius;
        return getPoint(index, radius);
    });
    const dataPolygonPoints = dataPoints.map(p => `${p.x},${p.y}`).join(' ');

    // 라벨 위치 계산
    const labelPositions = labels.map((label, index) => {
        const { x, y } = getPoint(index, maxRadius + 35);
        return { label, x, y };
    });

    return (
        <svg viewBox="0 0 300 300" className={`w-full h-full max-h-[300px] mx-auto ${className}`}>
            {/* 그리드 */}
            {gridLines}
            {/* 축 */}
            {axisLines}
            {/* 데이터 영역 */}
            <polygon
                points={dataPolygonPoints}
                fill="rgba(58, 120, 233, 0.2)"
                stroke="#3A78E9"
                strokeWidth="2"
            />
            {/* 라벨 */}
            {labelPositions.map((item, index) => (
                <text
                    key={index}
                    x={item.x}
                    y={item.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs font-bold fill-gray-700 font-sans"
                >
                    {item.label}
                </text>
            ))}
        </svg>
    );
}

export default PentagonChart;
