import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/class-name';
import { clampPercent } from '@/shared/lib/number';

interface CircularScoreProps {
  score: number;
  displayValue?: ReactNode;
  size?: number;
  strokeWidth?: number;
  radius?: number;
  trackClassName?: string;
  progressClassName?: string;
  textClassName?: string;
}

export function CircularScore({
  score,
  displayValue,
  size = 48,
  strokeWidth = 3,
  radius = (size - strokeWidth) / 2,
  trackClassName = 'text-gray-200',
  progressClassName = 'text-primary',
  textClassName = 'text-sm font-bold text-gray-900',
}: CircularScoreProps) {
  const boundedScore = clampPercent(score);
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (boundedScore / 100) * circumference;

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          className={trackClassName}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        <circle
          className={progressClassName}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className={cn('absolute inset-0 flex items-center justify-center', textClassName)}>
        {displayValue ?? score}
      </span>
    </div>
  );
}
