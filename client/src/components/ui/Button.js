import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
const variantClasses = {
    primary: "bg-foreground text-background hover:opacity-90 dark:bg-white dark:text-black",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-border bg-transparent hover:bg-secondary",
    ghost: "bg-transparent hover:bg-secondary",
};
const sizeClasses = {
    sm: "h-9 px-3.5 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-7 text-base",
};
export function buttonVariants({ variant = "primary", size = "md", className, } = {}) {
    return cn("inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50", variantClasses[variant], sizeClasses[size], className);
}
export const Button = forwardRef(({ className, variant = "primary", size = "md", ...props }, ref) => (_jsx("button", { ref: ref, className: buttonVariants({ variant, size, className }), ...props })));
Button.displayName = "Button";
export function ButtonLink({ to, variant = "primary", size = "md", className, children, ...props }) {
    return (_jsx(Link, { to: to, className: buttonVariants({ variant, size, className }), ...props, children: children }));
}
