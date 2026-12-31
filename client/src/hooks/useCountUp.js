import { useEffect, useRef, useState } from "react";
export const useCountUp = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    useEffect(() => {
        if (prefersReducedMotion.current) {
            setCount(end);
            return;
        }
        const startTime = performance.now();
        const animate = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easedProgress * end));
            if (progress < 1)
                requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [end, duration]);
    return count;
};
