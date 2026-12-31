import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useEffect, useState } from "react";
const initialState = {
    theme: "system",
    resolvedTheme: "light",
    setTheme: () => null,
};
const ThemeProviderContext = createContext(initialState);
export function ThemeProvider({ children, defaultTheme = "system", storageKey = "vite-ui-theme", ...props }) {
    const [theme, setThemeState] = useState(() => localStorage.getItem(storageKey) || defaultTheme);
    const [resolvedTheme, setResolvedTheme] = useState("light");
    useEffect(() => {
        const root = window.document.documentElement;
        const applyTheme = () => {
            root.classList.remove("light", "dark");
            let currentTheme;
            if (theme === "system") {
                currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light";
            }
            else {
                currentTheme = theme;
            }
            root.classList.add(currentTheme);
            setResolvedTheme(currentTheme);
        };
        applyTheme();
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", applyTheme);
        return () => mediaQuery.removeEventListener("change", applyTheme);
    }, [theme]);
    const value = {
        theme,
        resolvedTheme,
        setTheme: (newTheme) => {
            localStorage.setItem(storageKey, newTheme);
            setThemeState(newTheme);
        },
    };
    return (_jsx(ThemeProviderContext.Provider, { ...props, value: value, children: children }));
}
export { ThemeProviderContext };
