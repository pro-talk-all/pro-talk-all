import { useRef } from "react"
import { X } from "lucide-react"
import { cn } from "@/shared/lib/class-name"
import { useClickOutside } from "@/shared/hooks/use-click-outside"

interface TooltipInfoProps {
    title: string
    description: string
    isOpen: boolean
    onClose: () => void
    className?: string
}

function TooltipInfo({
    title,
    description,
    isOpen,
    onClose,
    className
}: TooltipInfoProps) {
    const tooltipRef = useRef<HTMLDivElement>(null)

    useClickOutside(tooltipRef, onClose, isOpen)

    if (!isOpen) return null

    return (
        <div
            ref={tooltipRef}
            className={cn(
                "absolute z-50",
                "bg-white rounded-xl",
                "shadow-lg border border-gray-200",
                "p-5 w-[320px]",
                "animate-in fade-in-0 zoom-in-95 duration-200",
                className
            )}
        >
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="닫기"
            >
                <X className="w-4 h-4 text-gray-400" />
            </button>

            <h3 className="text-lg font-bold text-gray-900 mb-3 pr-6">
                {title}
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed">
                {description}
            </p>

            <div className="absolute -bottom-2 left-3 w-4 h-4 bg-white border-b border-r border-gray-200 rotate-45" />
        </div>
    )
}

export { TooltipInfo }
