import { useEffect, useState, useRef } from "react";
export const useTypewriter = ({ phrases, typingSpeed = 80, deletingSpeed = 40, pauseDuration = 1500, }) => {
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [showCursor, setShowCursor] = useState(true);
    const prefersReducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    useEffect(() => {
        if (prefersReducedMotion.current) {
            setDisplayText(phrases[0]);
            return;
        }
        const currentPhrase = phrases[phraseIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentPhrase.length) {
                    setDisplayText(currentPhrase.slice(0, displayText.length + 1));
                }
                else {
                    setTimeout(() => setIsDeleting(true), pauseDuration);
                }
            }
            else {
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1));
                }
                else {
                    setIsDeleting(false);
                    setPhraseIndex((prev) => (prev + 1) % phrases.length);
                }
            }
        }, isDeleting ? deletingSpeed : typingSpeed);
        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);
    useEffect(() => {
        if (prefersReducedMotion.current)
            return;
        const cursorInterval = setInterval(() => setShowCursor((prev) => !prev), 530);
        return () => clearInterval(cursorInterval);
    }, []);
    return { displayText, showCursor };
};
