export interface DailyStudyLog {
    date: string;
    count: number;
}

export type PeriodDirection = 'prev' | 'next';

export const MONTH_LABELS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
] as const;

export const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''] as const;
export const LEVEL_COLORS = [
    'bg-[#E8EAF0]',
    'bg-[#C5D5F5]',
    'bg-[#93B4F5]',
    'bg-[#5A8DEF]',
    'bg-[#3A78E9]',
] as const;

export const BLOCK_SIZE_DESKTOP = 16;
export const BLOCK_MARGIN_DESKTOP = 4;
export const BLOCK_SIZE_MOBILE = 10;
export const BLOCK_MARGIN_MOBILE = 2;
export const BLOCK_RADIUS = 5;
export const MONTH_LABEL_OFFSET = 40;

const getHalfBounds = (isFirstHalf: boolean) => ({
    startMonth: isFirstHalf ? 0 : 6,
    endMonth: isFirstHalf ? 5 : 11,
});

export const isDateInHalf = (date: Date, year: number, isFirstHalf: boolean) => {
    if (date.getFullYear() !== year) return false;

    const { startMonth, endMonth } = getHalfBounds(isFirstHalf);
    const month = date.getMonth();
    return month >= startMonth && month <= endMonth;
};

export const getStartOfToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
};

export const getWeeksInHalf = (year: number, isFirstHalf: boolean) => {
    const { startMonth, endMonth } = getHalfBounds(isFirstHalf);
    const startDate = new Date(year, startMonth, 1);
    const endDate = new Date(year, endMonth + 1, 0);
    const cursor = new Date(startDate);
    const weeks: Date[][] = [];

    cursor.setDate(startDate.getDate() - startDate.getDay());

    while (cursor <= endDate) {
        const week = Array.from({ length: 7 }, () => {
            const date = new Date(cursor);
            cursor.setDate(cursor.getDate() + 1);
            return date;
        });

        weeks.push(week);
    }

    return weeks;
};

export const getMonthLabels = (weeks: Date[][], year: number, isFirstHalf: boolean) => {
    const { startMonth, endMonth } = getHalfBounds(isFirstHalf);
    const labels: { month: string; colStart: number }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, index) => {
        const midWeekDay = week[3];
        const monthIndex = midWeekDay.getMonth();

        if (
            midWeekDay.getFullYear() === year
            && monthIndex >= startMonth
            && monthIndex <= endMonth
            && monthIndex !== lastMonth
        ) {
            labels.push({
                month: MONTH_LABELS[monthIndex],
                colStart: index,
            });
            lastMonth = monthIndex;
        }
    });

    return labels;
};

export const getNextPeriod = (year: number, isFirstHalf: boolean, direction: PeriodDirection) => {
    if (direction === 'prev') {
        return isFirstHalf
            ? { year: year - 1, isFirstHalf: false }
            : { year, isFirstHalf: true };
    }

    return isFirstHalf
        ? { year, isFirstHalf: false }
        : { year: year + 1, isFirstHalf: true };
};

export const getStudyLevel = (count = 0) => {
    if (count <= 0) return 0;
    return Math.min(count, LEVEL_COLORS.length - 1);
};

export const getBlockStyle = (blockSize: number) => ({
    width: `${blockSize}px`,
    height: `${blockSize}px`,
    borderRadius: `${BLOCK_RADIUS}px`,
});
