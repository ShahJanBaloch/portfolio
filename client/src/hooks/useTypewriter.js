import { useEffect, useState, useRef } from "react";
export const useTypewriter = (words, options = {}) => {
    const { typingSpeed = 80, deletingSpeed = 40, pauseDuration = 2000, } = options;
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [wordIndex, setWordIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    useEffect(() => {
        if (prefersReducedMotion.current) {
            setDisplayText(words[wordIndex]);
            return;
        }
        const currentWord = words[wordIndex];
        if (isPaused) {
            const pauseTimeout = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, pauseDuration);
            return () => clearTimeout(pauseTimeout);
        }
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentWord.length) {
                    setDisplayText(currentWord.slice(0, displayText.length + 1));
                }
                else {
                    setIsPaused(true);
                }
            }
            else {
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1));
                }
                else {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);
        return () => clearTimeout(timeout);
    }, [
        displayText,
        isDeleting,
        wordIndex,
        words,
        typingSpeed,
        deletingSpeed,
        pauseDuration,
        isPaused,
    ]);
    return { displayText, isTyping: !isDeleting && !isPaused };
};
