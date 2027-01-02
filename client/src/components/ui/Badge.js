import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../../lib/utils";
export function TechBadge({ children, className, }) {
    return (_jsx("span", { className: cn("inline-flex items-center rounded-md border border-border/70 bg-secondary/60 px-2 py-1 text-xs font-medium text-muted-foreground", className), children: children }));
}
export function StatusDot({ className, }) {
    return (_jsxs("span", { className: cn("relative flex h-2 w-2", className), role: "status", "aria-label": "Available", children: [_jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-60" }), _jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-cyan-500" })] }));
}
export function IconBadge({ icon: Icon, className, }) {
    return (_jsx("span", { className: cn("flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/60", className), children: _jsx(Icon, { className: "h-4 w-4 text-cyan-700 dark:text-cyan-400", "aria-hidden": "true" }) }));
}
