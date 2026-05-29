import { useCountUp } from '@/shared/hooks/use-count-up';

interface CountUpProps {
    end: number;
    duration?: number;
    className?: string;
    prefix?: string;
    suffix?: string;
}

export const CountUp = ({ end, duration = 1000, className, prefix = '', suffix = '' }: CountUpProps) => {
    const count = useCountUp(end, duration);

    return (
        <span className={className}>
            {prefix}
            {Math.round(count).toLocaleString()}
            {suffix}
        </span>
    );
};
