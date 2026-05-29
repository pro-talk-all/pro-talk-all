import { useEffect, useRef, useState, type ComponentProps } from "react"
import { DayPicker, DayButton } from "react-day-picker"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/shared/lib/class-name"
import { Button } from "@/shared/ui/button";
import { formatDotYearMonth } from "@/shared/lib/date";

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

interface DatePickerPopupProps {
    selected?: Date
    onSelect?: (date: Date | undefined) => void
    onClose?: () => void
    className?: string
}

function DatePickerPopup({
    selected,
    onSelect,
    onClose,
    className
}: DatePickerPopupProps) {
    const [month, setMonth] = useState<Date>(() => selected ?? new Date())

    const handleSelect = (date: Date | undefined) => {
        onSelect?.(date)
        onClose?.()
    }

    const goToPreviousMonth = () => {
        setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))
    }

    const goToNextMonth = () => {
        setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))
    }

    return (
        <div className={cn(
            "absolute top-full right-0 mt-2",
            "bg-white rounded-xl shadow-lg",
            "border border-gray-200 p-4",
            "z-50",
            className
        )}>
            <div className="flex justify-between items-center mb-3 px-1">
                <button
                    type="button"
                    onClick={goToPreviousMonth}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="이전 달"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-500" />
                </button>

                <span className="text-lg font-semibold text-gray-800">
                    {formatDotYearMonth(month)}
                </span>

                <button
                    type="button"
                    onClick={goToNextMonth}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="다음 달"
                >
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            <DayPicker
                mode="single"
                selected={selected}
                onSelect={handleSelect}
                month={month}
                onMonthChange={setMonth}
                weekStartsOn={1}
                className="p-0 font-sans"
                classNames={{
                    root: "w-full",
                    months: "flex flex-col",
                    month: "flex flex-col",
                    month_caption: "hidden",
                    nav: "hidden",
                    month_grid: "w-full border-collapse",
                    weekdays: "flex",
                    weekday: "w-10 h-8 flex items-center justify-center text-gray-500 text-sm font-medium",
                    week: "flex",
                    day: "w-10 h-10 flex items-center justify-center",
                    day_button: "w-9 h-9 rounded-full text-sm font-normal text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-center",
                    selected: "!bg-gray-200 !text-gray-900 font-medium",
                    today: "font-bold text-primary",
                    outside: "text-gray-300",
                }}
                components={{
                    MonthCaption: () => <></>,
                    Nav: () => <></>,
                    DayButton: DatePickerDayButton,
                }}
                formatters={{
                    formatWeekdayName: (date: Date) => {
                        return WEEKDAY_LABELS[date.getDay() === 0 ? 6 : date.getDay() - 1]
                    }
                }}
                disabled={{ after: new Date() }}
            />
        </div>
    )
}

function DatePickerDayButton({
    className,
    day,
    modifiers,
    ...props
}: ComponentProps<typeof DayButton>) {
    const ref = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (modifiers.focused) ref.current?.focus()
    }, [modifiers.focused])

    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            className={cn(
                "w-9 h-9 rounded-full text-sm font-normal text-gray-700",
                "hover:bg-gray-100 transition-colors",
                modifiers.outside && "text-gray-300",
                modifiers.selected && "!bg-gray-200 !text-gray-900 font-medium",
                modifiers.today && !modifiers.selected && "font-bold text-primary",
                modifiers.disabled && "text-gray-200 cursor-not-allowed hover:bg-transparent",
                className
            )}
            {...props}
        />
    )
}

export { DatePickerPopup }
