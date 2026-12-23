import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useEffect, useState } from "react";
const initialState = {
    theme: "system",
    resolvedTheme: "light",
    setTheme: () => null,
};
const ThemeProviderContext = createContext(initialState);
export function ThemeProvider({ children, defaultTheme = "system", storageKey = "vite-ui-theme", ...props }) {
    const [theme, setTheme] = useState(() => localStorage.getItem(storageKey) || defaultTheme);
    const [resolvedTheme, setResolvedTheme] = useState("light");
    useEffect(() => {
        const root = window.document.documentElement;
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
    }, [theme]);
    const value = {
        theme,
        resolvedTheme,
        setTheme: (theme) => {
            localStorage.setItem(storageKey, theme);
            setTheme(theme);
        },
    };
    return (_jsx(ThemeProviderContext.Provider, { ...props, value: value, children: children }));
}
export { ThemeProviderContext };
