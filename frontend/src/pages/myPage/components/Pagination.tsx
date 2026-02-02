import React from 'react';
import { Play } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex justify-center items-center mt-8 gap-4 text-sm">
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`transition-colors ${page === currentPage
                        ? 'font-bold text-gray-900 text-base'
                        : 'text-gray-400 hover:text-gray-600 text-xs'
                        }`}
                >
                    {page}
                </button>
            ))}
            <button className="text-gray-400 hover:text-gray-600 flex items-center justify-center ml-2">
                <Play className="w-4 h-4" />
            </button>
        </div>
    );
};
