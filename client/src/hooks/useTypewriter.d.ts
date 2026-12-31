interface UseTypewriterOptions {
    phrases: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
}
export declare const useTypewriter: ({ phrases, typingSpeed, deletingSpeed, pauseDuration, }: UseTypewriterOptions) => {
    displayText: string;
    showCursor: boolean;
};
export {};
