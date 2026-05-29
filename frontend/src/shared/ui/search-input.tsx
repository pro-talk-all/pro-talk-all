import type { InputHTMLAttributes } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/shared/lib/class-name';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type' | 'value'> {
  value: string;
  onValueChange: (value: string) => void;
  containerClassName?: string;
  iconClassName?: string;
}

export function SearchInput({
  value,
  onValueChange,
  containerClassName,
  iconClassName,
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn('relative', containerClassName)}>
      <input
        {...props}
        type="text"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(
          'w-64 pl-4 pr-10 py-2 rounded-lg border-none bg-white shadow-custom text-sm focus:ring-2 focus:ring-primary placeholder-gray-400',
          className
        )}
      />
      <Search
        className={cn(
          'pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400',
          iconClassName
        )}
        aria-hidden="true"
      />
    </div>
  );
}
