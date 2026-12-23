interface UseTypewriterOptions {
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}
export declare const useTypewriter: (
  words: string[],
  options?: UseTypewriterOptions,
) => {
  displayText: string;
  isTyping: boolean;
};
export {};
