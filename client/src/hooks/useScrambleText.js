import { useCallback, useRef, useState } from "react";
const CHARS = "!<>-_\\/[]{}—=+*^?#________";
export const useScrambleText = (originalText) => {
    const [displayText, setDisplayText] = useState(originalText);
    const animationRef = useRef(null);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const scramble = useCallback(() => {
        if (prefersReducedMotion.current)
            return;
        let iteration = 0;
        const originalChars = originalText.split("");
        const animate = () => {
            setDisplayText(originalChars
                .map((char, index) => {
                if (char === " ")
                    return " ";
                if (index < iteration)
                    return originalChars[index];
                return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
                .join(""));
            if (iteration < originalText.length) {
                iteration += 0.5;
                animationRef.current = requestAnimationFrame(animate);
            }
            else {
                setDisplayText(originalText);
            }
        };
        if (animationRef.current)
            cancelAnimationFrame(animationRef.current);
        animationRef.current = requestAnimationFrame(animate);
    }, [originalText]);
    const reset = useCallback(() => {
        if (animationRef.current)
            cancelAnimationFrame(animationRef.current);
        setDisplayText(originalText);
    }, [originalText]);
    return { displayText, handlers: { onMouseEnter: scramble, onFocus: scramble, onMouseLeave: reset, onBlur: reset } };
};
