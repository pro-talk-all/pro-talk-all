import { useEffect, useState, useRef } from 'react';

/**
 * 숫자가 목표값까지 부드럽게 증가/감소하는 애니메이션 훅
 * @param end 목표 값
 * @param duration 애니메이션 지속 시간 (ms)
 * @returns 현재 애니메이션 중인 값
 */
export const useCountUp = (end: number, duration = 1000) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0); // 애니메이션 중단 시점의 값을 저장하기 위한 ref

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;
    const startValue = countRef.current; // 현재 표시되고 있는 값에서 시작

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      // Ease out quart (부드러운 감속)
      const ease = 1 - Math.pow(1 - percentage, 4);

      const current = startValue + (end - startValue) * ease;
      countRef.current = current;
      setCount(current);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        countRef.current = end; // 정확한 목표값으로 보정
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
};

interface CountUpProps {
  end: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

/**
 * 숫자가 부드럽게 오르는 텍스트 컴포넌트
 */
export const CountUp = ({ end, duration = 1000, className, prefix = '', suffix = '' }: CountUpProps) => {
  const count = useCountUp(end, duration);
  return <span className={className}>{prefix}{Math.round(count).toLocaleString()}{suffix}</span>;
};
