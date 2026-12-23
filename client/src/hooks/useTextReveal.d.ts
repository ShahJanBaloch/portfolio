interface UseTextRevealOptions {
    triggerOnce?: boolean;
    threshold?: number;
}
export declare const useTextReveal: ({ triggerOnce, threshold, }?: UseTextRevealOptions) => {
    ref: import("react").RefObject<HTMLHeadingElement>;
    isRevealed: boolean;
};
export {};
