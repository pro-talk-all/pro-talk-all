import { useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { formatDotDate, formatIsoDate, isSameCalendarDate } from "@/shared/lib/date"
import { cn } from "@/shared/lib/class-name"
import {
    BLOCK_MARGIN_DESKTOP,
    BLOCK_MARGIN_MOBILE,
    BLOCK_SIZE_DESKTOP,
    BLOCK_SIZE_MOBILE,
    LEVEL_COLORS,
    MONTH_LABEL_OFFSET,
    WEEKDAY_LABELS,
    getBlockStyle,
    getMonthLabels,
    getNextPeriod,
    getStartOfToday,
    getStudyLevel,
    getWeeksInHalf,
    isDateInHalf,
    type DailyStudyLog,
    type PeriodDirection,
} from "./yearly-calendar-model"

export type { DailyStudyLog } from "./yearly-calendar-model"

interface YearlyCalendarProps {
    year?: number;
    studiedLogs?: DailyStudyLog[];
    onYearChange?: (year: number) => void;
    onDateClick?: (date: Date) => void;
    selectedDate?: Date | null;
    className?: string;
}

function YearlyCalendar({
    year: propYear,
    studiedLogs = [],
    onYearChange,
    onDateClick,
    selectedDate,
    className
}: YearlyCalendarProps) {
    const currentDate = useMemo(() => new Date(), []);
    const [isSmallScreen, setIsSmallScreen] = useState(false);
    const [year, setYear] = useState(propYear ?? currentDate.getFullYear());
    const [isFirstHalf, setIsFirstHalf] = useState(currentDate.getMonth() < 6);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsSmallScreen(window.innerWidth < 1024);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    const blockSize = isSmallScreen ? BLOCK_SIZE_MOBILE : BLOCK_SIZE_DESKTOP;
    const blockMargin = isSmallScreen ? BLOCK_MARGIN_MOBILE : BLOCK_MARGIN_DESKTOP;
    const cellUnit = blockSize + blockMargin;
    const blockStyle = getBlockStyle(blockSize);

    const today = useMemo(() => getStartOfToday(), []);
    const weeks = useMemo(() => getWeeksInHalf(year, isFirstHalf), [year, isFirstHalf]);
    const monthLabels = useMemo(() => getMonthLabels(weeks, year, isFirstHalf), [weeks, year, isFirstHalf]);
    const studyCountByDate = useMemo(() => {
        return new Map(studiedLogs.map((log) => [log.date, log.count]));
    }, [studiedLogs]);

    const handlePeriodChange = (direction: PeriodDirection) => {
        const nextPeriod = getNextPeriod(year, isFirstHalf, direction);

        setYear(nextPeriod.year);
        setIsFirstHalf(nextPeriod.isFirstHalf);
        onYearChange?.(nextPeriod.year);
    };

    return (
        <div className={cn('w-full h-full flex flex-col', className)}>
            <div className="flex items-center gap-2 mb-3">
                <button
                    type="button"
                    onClick={() => handlePeriodChange('prev')}
                    className="p-1 rounded hover:bg-gray-200 transition-colors"
                    aria-label="이전 반기"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </button>

                <span className="text-gray-900 text-xl font-bold">
                    {year} {isFirstHalf ? '상반기' : '하반기'}
                </span>

                <button
                    type="button"
                    onClick={() => handlePeriodChange('next')}
                    className="p-1 rounded hover:bg-gray-200 transition-colors"
                    aria-label="다음 반기"
                >
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
            </div>

            <div className="flex-1 flex items-start justify-center overflow-hidden">
                <div className="flex flex-col">
                    <div className="flex mb-2" style={{ marginLeft: `${MONTH_LABEL_OFFSET}px` }}>
                        {monthLabels.map((label, index) => {
                            const nextLabel = monthLabels[index + 1];
                            const width = nextLabel
                                ? (nextLabel.colStart - label.colStart) * cellUnit
                                : cellUnit * 5;

                            return (
                                <span
                                    key={label.month}
                                    className="text-sm text-gray-500 font-semibold"
                                    style={{
                                        width: `${width}px`,
                                        marginLeft: index === 0 ? `${label.colStart * cellUnit}px` : 0,
                                    }}
                                >
                                    {label.month}
                                </span>
                            );
                        })}
                    </div>

                    <div className="flex">
                        <div className="flex flex-col mr-2 w-8" style={{ gap: `${blockMargin}px` }}>
                            {WEEKDAY_LABELS.map((label, index) => (
                                label ? (
                                    <span
                                        key={label}
                                        className="text-sm text-gray-400 flex items-center"
                                        style={{ height: `${blockSize}px` }}
                                    >
                                        {label}
                                    </span>
                                ) : (
                                    <div key={`spacer-${index}`} style={{ height: `${blockSize}px` }} />
                                )
                            ))}
                        </div>

                        <div className="flex" style={{ gap: `${blockMargin}px` }}>
                            {weeks.map((week) => (
                                <div key={formatIsoDate(week[0])} className="flex flex-col" style={{ gap: `${blockMargin}px` }}>
                                    {week.map((date) => {
                                        const inHalf = isDateInHalf(date, year, isFirstHalf);
                                        const future = date > today;
                                        const isoDate = formatIsoDate(date);
                                        const count = studyCountByDate.get(isoDate) ?? 0;
                                        const level = getStudyLevel(count);
                                        const isSelected = Boolean(selectedDate && isSameCalendarDate(date, selectedDate));
                                        const clickable = Boolean(inHalf && !future && onDateClick);

                                        return (
                                            <div
                                                key={isoDate}
                                                onClick={() => {
                                                    if (clickable) {
                                                        onDateClick?.(date);
                                                    }
                                                }}
                                                className={cn(
                                                    'transition-all relative',
                                                    !inHalf && 'opacity-0',
                                                    inHalf && (future ? 'bg-gray-100' : LEVEL_COLORS[level]),
                                                    inHalf && isSameCalendarDate(date, today) && !isSelected && 'ring-2 ring-[#3A78E9] ring-offset-1',
                                                    inHalf && isSelected && 'ring-2 ring-gray-900 ring-offset-2 z-10',
                                                    clickable && !isSelected && 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-1',
                                                    clickable ? 'cursor-pointer' : 'cursor-default'
                                                )}
                                                style={blockStyle}
                                                title={inHalf ? (future ? 'Future' : `${formatDotDate(date)} (${count} activities)`) : ''}
                                            />
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-3">
                <span className="text-sm text-gray-400">Less</span>
                {LEVEL_COLORS.map((color) => (
                    <div key={color} style={blockStyle} className={color} />
                ))}
                <span className="text-sm text-gray-400">More</span>
            </div>
        </div>
    );
}

export { YearlyCalendar }
