import { useEffect } from "react";
import { useLocation } from "react-router-dom";
export function ScrollToTop({ children }) {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) {
            const id = decodeURIComponent(hash.replace("#", ""));
            const timer = window.setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 50);
            return () => window.clearTimeout(timer);
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);
    return children ?? null;
}
