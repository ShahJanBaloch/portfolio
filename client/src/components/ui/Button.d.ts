import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { type LinkProps } from "react-router-dom";
type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";
export declare function buttonVariants({ variant, size, className, }?: {
    variant?: Variant;
    size?: Size;
    className?: string;
}): string;
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
interface ButtonLinkProps extends LinkProps {
    variant?: Variant;
    size?: Size;
    children: ReactNode;
    className?: string;
}
export declare function ButtonLink({ to, variant, size, className, children, ...props }: ButtonLinkProps): import("react").JSX.Element;
export {};
