import type { ReactNode } from 'react';
import { Button } from '@/shared/ui/button';
import { ButtonGroup } from '@/shared/ui/button-group';
import { cn } from '@/shared/lib/class-name';

export interface SegmentedFilterOption<T extends string> {
  value: T;
  label: ReactNode;
}

interface SegmentedFilterProps<T extends string> {
  value: T;
  options: readonly SegmentedFilterOption<T>[];
  onValueChange: (value: T) => void;
  clearValue?: T;
  className?: string;
  buttonClassName?: string;
}

export function SegmentedFilter<T extends string>({
  value,
  options,
  onValueChange,
  clearValue,
  className,
  buttonClassName,
}: SegmentedFilterProps<T>) {
  return (
    <ButtonGroup className={cn('p-1 rounded-xl bg-gray-200', className)}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <Button
            key={option.value}
            onClick={() => onValueChange(isSelected && clearValue ? clearValue : option.value)}
            variant="ghost"
            className={cn(
              'px-4 py-1.5 text-sm font-bold transition-all h-auto',
              buttonClassName,
              isSelected
                ? 'bg-[#5B85EA] text-white shadow-md hover:bg-[#4a70d0] hover:text-white'
                : 'text-gray-500 hover:text-gray-700 bg-transparent'
            )}
          >
            {option.label}
          </Button>
        );
      })}
    </ButtonGroup>
  );
}
