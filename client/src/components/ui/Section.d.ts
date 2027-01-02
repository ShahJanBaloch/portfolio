import type { ReactNode } from "react";
type Align = "left" | "center";
export declare function Section({ id, className, children, labelledBy, }: {
    id?: string;
    className?: string;
    children: ReactNode;
    labelledBy?: string;
}): import("react").JSX.Element;
export declare function SectionHeading({ eyebrow, title, description, align, children, titleId, }: {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    align?: Align;
    children?: ReactNode;
    titleId?: string;
}): import("react").JSX.Element;
export {};
