import { useState, useCallback, useRef } from "react";
const CHARS = "!<>-_\\/[]{}—=+*^?#________";
export const useScrambleText = (originalText) => {
    const [displayText, setDisplayText] = useState(originalText);
    const intervalRef = useRef(null);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const scramble = useCallback(() => {
        if (prefersReducedMotion.current)
            return;
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(originalText
                .split("")
                .map((_, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
                .join(""));
            iteration += 1 / 3;
            if (iteration >= originalText.length) {
                setDisplayText(originalText);
                if (intervalRef.current)
                    clearInterval(intervalRef.current);
            }
        }, 30);
        intervalRef.current = interval;
    }, [originalText]);
    const reset = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setDisplayText(originalText);
    }, [originalText]);
    return {
        displayText,
        handlers: {
            onMouseEnter: scramble,
            onMouseLeave: reset,
            onFocus: scramble,
            onBlur: reset,
        },
    };
};
