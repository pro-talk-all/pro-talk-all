import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/class-name';
import { LoadingSpinner } from '@/shared/ui/loading-spinner';

interface PageStateProps {
  message?: ReactNode;
  className?: string;
}

export function PageLoadingState({ message, className }: PageStateProps) {
  return (
    <div className={cn('flex h-full items-center justify-center', className)}>
      <div className="flex items-center gap-3 text-gray-600">
        <LoadingSpinner size={message ? 'sm' : 'lg'} />
        {message && <span>{message}</span>}
      </div>
    </div>
  );
}

export function PageErrorState({ message, className }: Required<Pick<PageStateProps, 'message'>> & Pick<PageStateProps, 'className'>) {
  return (
    <div className={cn('flex h-full items-center justify-center', className)}>
      <div className="text-red-600">{message}</div>
    </div>
  );
}
