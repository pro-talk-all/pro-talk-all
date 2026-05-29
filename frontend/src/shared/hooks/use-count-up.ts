import { useEffect, useRef, useState } from 'react';
import { clamp } from '@/shared/lib/number';

export const useCountUp = (end: number, duration = 1000) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;
    const startValue = countRef.current;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = clamp(progress / duration, 0, 1);

      const ease = 1 - Math.pow(1 - percentage, 4);

      const current = startValue + (end - startValue) * ease;
      countRef.current = current;
      setCount(current);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        countRef.current = end;
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return count;
};
