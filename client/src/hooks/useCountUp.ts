import { useEffect, useState, useRef } from "react";

interface UseCountUpOptions {
  duration?: number;
}

export const useCountUp = (
  target: number,
  enabled: boolean = true,
  options: UseCountUpOptions = {},
) => {
  const { duration = 2000 } = options;
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const prefersReducedMotion = useRef(
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!enabled) return;

    if (prefersReducedMotion.current) {
      setCount(target);
      return;
    }

    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const progress = Math.min(
        (timestamp - startTimeRef.current) / duration,
        1,
      );
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, enabled]);

  return count;
};
