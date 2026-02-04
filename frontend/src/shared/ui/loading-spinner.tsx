import React from 'react';

interface LoadingSpinnerProps {
    className?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ className = '', size = 'md' }) => {

    const sizeClasses = {
        xs: 'w-4 h-4 border-2',
        sm: 'w-6 h-6 border-2',
        md: 'w-8 h-8 border-[3px]',
        lg: 'w-12 h-12 border-4',
        xl: 'w-24 h-24 border-[6px]',
    };

    return (
        <div className={`relative border-transparent ${sizeClasses[size]} ${className}`}>
            <div className={`absolute inset-0 rounded-full border-blue-100 dark:border-blue-900/30 ${sizeClasses[size].split(' ')[2]}`}></div>
            <div className={`absolute inset-0 rounded-full border-[#546EF6] border-t-transparent animate-spin ${sizeClasses[size].split(' ')[2]}`}></div>
        </div>
    );
};
