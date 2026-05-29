import type { ReactElement } from 'react';
import { cn } from '@/shared/lib/class-name';

export interface PentagonChartProps {
    data: number[];
    labels: string[];
    className?: string;
}

interface ChartPoint {
    x: number;
    y: number;
}

const CHART_SIZE = 300;
const CENTER = CHART_SIZE / 2;
const MAX_RADIUS = 100;
const AXIS_COUNT = 5;
const GRID_LEVELS = 4;

const getPoint = (index: number, radius: number): ChartPoint => {
    const angle = (Math.PI * 2 * index) / AXIS_COUNT - Math.PI / 2;
    return {
        x: CENTER + radius * Math.cos(angle),
        y: CENTER + radius * Math.sin(angle),
    };
};

const toPolygonPoints = (points: ChartPoint[]) => (
    points.map((point) => `${point.x},${point.y}`).join(' ')
);

const createGridLines = () => {
    return Array.from({ length: GRID_LEVELS }, (_, index) => {
        const level = index + 1;
        const radius = (MAX_RADIUS / GRID_LEVELS) * level;
        const points = Array.from({ length: AXIS_COUNT }, (_, axisIndex) => getPoint(axisIndex, radius));

        return (
            <polygon
                key={level}
                points={toPolygonPoints(points)}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray={level < GRID_LEVELS ? "4,4" : "none"}
            />
        );
    });
};

const createAxisLines = () => {
    return Array.from({ length: AXIS_COUNT }, (_, index) => {
        const { x, y } = getPoint(index, MAX_RADIUS);

        return (
            <line
                key={`axis-${index}`}
                x1={CENTER}
                y1={CENTER}
                x2={x}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray="4,4"
            />
        );
    });
};

function PentagonChartFrame({
    className,
    children,
}: {
    className?: string;
    children: ReactElement | ReactElement[];
}) {
    return (
        <svg viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`} className={cn('w-full h-full max-h-[300px] mx-auto', className)}>
            {children}
        </svg>
    );
}

export function PentagonChart({ data, labels, className }: PentagonChartProps) {
    const gridLines = createGridLines();
    const axisLines = createAxisLines();
    const hasData = data.length > 0 && labels.length > 0;

    if (!hasData) {
        return (
            <PentagonChartFrame className={className}>
                {[...gridLines, ...axisLines]}
            </PentagonChartFrame>
        );
    }

    const dataPoints = data.map((value, index) => getPoint(index, (value / 100) * MAX_RADIUS));
    const labelPositions = labels.map((label, index) => ({
        label,
        ...getPoint(index, MAX_RADIUS + 35),
    }));

    return (
        <PentagonChartFrame className={className}>
            {[
                ...gridLines,
                ...axisLines,
                <polygon
                    key="data"
                    points={toPolygonPoints(dataPoints)}
                    fill="rgba(58, 120, 233, 0.2)"
                    stroke="#3A78E9"
                    strokeWidth="2"
                />,
                ...labelPositions.map((item, index) => (
                    <text
                        key={`${item.label}-${index}`}
                        x={item.x}
                        y={item.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-xs font-bold fill-gray-700 font-sans"
                    >
                        {item.label}
                    </text>
                )),
            ]}
        </PentagonChartFrame>
    );
}
