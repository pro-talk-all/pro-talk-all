import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getPageNumbers } from '@/shared/lib/pagination';
import { clamp } from '@/shared/lib/number';
import { cn } from '@/shared/lib/class-name';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationControlsProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className={cn('mt-8 flex justify-center items-center space-x-2 text-sm text-gray-500', className)}>
      <button
        className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
        onClick={() => onPageChange(clamp(currentPage - 1, 1, totalPages))}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {getPageNumbers(totalPages).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            'cursor-pointer text-xs px-2 py-1 rounded transition-colors',
            page === currentPage ? 'font-bold text-text-light bg-gray-100' : 'hover:bg-gray-100'
          )}
        >
          {page}
        </button>
      ))}

      <button
        className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50"
        onClick={() => onPageChange(clamp(currentPage + 1, 1, totalPages))}
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
