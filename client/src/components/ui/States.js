import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../../lib/utils";
export function LoadingState({ label = "Loading…", className, }) {
    return (_jsxs("div", { className: cn("flex flex-col items-center justify-center gap-3 py-16 text-sm text-muted-foreground", className), role: "status", "aria-live": "polite", children: [_jsx(Loader2, { className: "h-5 w-5 animate-spin text-cyan-600 dark:text-cyan-400", "aria-hidden": "true" }), _jsx("span", { children: label })] }));
}
export function ErrorState({ title = "Something went wrong", description = "Please try again in a moment. If the problem continues, get in touch directly.", onRetry, className, }) {
    return (_jsxs("div", { role: "alert", className: cn("mx-auto max-w-lg rounded-xl border border-destructive/25 bg-destructive/5 p-6 text-center", className), children: [_jsx("span", { className: "mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10", children: _jsx(AlertTriangle, { className: "h-5 w-5 text-destructive", "aria-hidden": "true" }) }), _jsx("h2", { className: "mt-4 text-lg font-semibold text-foreground", children: title }), _jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: description }), onRetry ? (_jsx(Button, { variant: "outline", size: "sm", className: "mt-5", onClick: onRetry, children: "Try again" })) : null] }));
}
export function EmptyState({ icon: Icon, title, description, children, className, }) {
    return (_jsxs("div", { className: cn("rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center", className), children: [_jsx("span", { className: "mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-secondary", children: _jsx(Icon, { className: "h-5 w-5 text-muted-foreground", "aria-hidden": "true" }) }), _jsx("h3", { className: "mt-4 text-base font-semibold text-foreground", children: title }), _jsx("p", { className: "mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground", children: description }), children ? _jsx("div", { className: "mt-5", children: children }) : null] }));
}
