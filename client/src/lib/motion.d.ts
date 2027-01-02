import type { ReactNode } from "react";
import { type Variants } from "framer-motion";
export declare const fadeUp: Variants;
export declare const fadeIn: Variants;
export declare const stagger: Variants;
export declare function Reveal({ children, className, delay, }: {
    children: ReactNode;
    className?: string;
    delay?: number;
}): import("react").JSX.Element;
