import { useEffect, useRef, useState } from "react";

interface UseTextRevealOptions {
  triggerOnce?: boolean;
  threshold?: number;
}

export const useTextReveal = ({
  triggerOnce = true,
  threshold = 0.5,
}: UseTextRevealOptions = {}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const prefersReducedMotion = useRef(
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (prefersReducedMotion.current) {
      setIsRevealed(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsRevealed(false);
        }
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [triggerOnce, threshold]);

  return { ref, isRevealed };
};
