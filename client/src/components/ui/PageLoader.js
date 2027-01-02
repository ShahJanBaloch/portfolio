import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Loader2 } from "lucide-react";
export function PageLoader() {
    return (_jsx("div", { className: "flex min-h-[60vh] items-center justify-center", role: "status", "aria-live": "polite", children: _jsxs("div", { className: "flex flex-col items-center gap-3 text-sm text-muted-foreground", children: [_jsx(Loader2, { className: "h-5 w-5 animate-spin text-cyan-600 dark:text-cyan-400", "aria-hidden": "true" }), _jsx("span", { children: "Loading\u2026" })] }) }));
}
