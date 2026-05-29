import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/class-name';

interface PageHeaderProps {
  title: ReactNode;
  icon?: ReactNode;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
}

export function PageHeader({
  title,
  icon,
  className,
  iconClassName,
  titleClassName,
}: PageHeaderProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {icon && (
        <div
          className={cn(
            'w-10 h-10 bg-p-blue-light rounded-lg flex items-center justify-center [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-p-blue-dark',
            iconClassName
          )}
        >
          {icon}
        </div>
      )}
      <h1 className={cn('font-nexon text-2xl font-bold text-p-black', titleClassName)}>
        {title}
      </h1>
    </div>
  );
}
