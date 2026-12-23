import { useEffect, useState, useRef } from "react";
export const useCountUp = (target, enabled = true, options = {}) => {
    const { duration = 2000 } = options;
    const [count, setCount] = useState(0);
    const startTimeRef = useRef(null);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    useEffect(() => {
        if (!enabled)
            return;
        if (prefersReducedMotion.current) {
            setCount(target);
            return;
        }
        let animationFrame;
        const animate = (timestamp) => {
            if (startTimeRef.current === null)
                startTimeRef.current = timestamp;
            const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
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
