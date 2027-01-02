import { jsx as _jsx } from "react/jsx-runtime";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = resolvedTheme === "dark";
    return (_jsx("button", { type: "button", onClick: () => setTheme(isDark ? "light" : "dark"), className: "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground", "aria-label": isDark ? "Switch to light theme" : "Switch to dark theme", title: isDark ? "Switch to light theme" : "Switch to dark theme", children: isDark ? (_jsx(Sun, { className: "h-4 w-4", "aria-hidden": "true" })) : (_jsx(Moon, { className: "h-4 w-4", "aria-hidden": "true" })) }));
}
