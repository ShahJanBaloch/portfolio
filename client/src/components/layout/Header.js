import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { ButtonLink } from "../ui/Button";
import { cn } from "../../lib/utils";
const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Work", to: "/projects" },
    { label: "Skills", to: "/skills" },
    { label: "Certificates", to: "/certificates" },
    { label: "Contact", to: "/contact" },
];
export function Header() {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    useEffect(() => {
        setOpen(false);
    }, [pathname]);
    useEffect(() => {
        if (!open)
            return undefined;
        const onKey = (event) => {
            if (event.key === "Escape")
                setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previous;
        };
    }, [open]);
    const isActive = (to) => to === "/" ? pathname === "/" : pathname.startsWith(to);
    return (_jsxs("header", { className: "fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl", children: [_jsxs("div", { className: "mx-auto flex h-16 max-w-wide items-center justify-between px-5 sm:px-8 lg:px-10", children: [_jsxs(Link, { to: "/", className: "group flex items-center gap-2.5", "aria-label": "Shah Jan \u2014 home", children: [_jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-xs font-bold tracking-tight text-background dark:bg-white dark:text-black", children: "SJ" }), _jsxs("span", { className: "hidden flex-col leading-tight sm:flex", children: [_jsx("span", { className: "text-sm font-semibold tracking-tight text-foreground", children: "Shah Jan" }), _jsx("span", { className: "text-[11px] text-muted-foreground", children: "Full-Stack \u00B7 Mobile \u00B7 AI" })] })] }), _jsx("nav", { className: "hidden items-center gap-1 md:flex", "aria-label": "Main navigation", children: navLinks.map(({ label, to }) => {
                            const active = isActive(to);
                            return (_jsxs(Link, { to: to, className: cn("relative rounded-md px-3 py-2 text-sm font-medium transition-colors", active
                                    ? "text-foreground"
                                    : "text-muted-foreground hover:text-foreground"), children: [label, active ? (_jsx("span", { "aria-hidden": "true", className: "absolute inset-x-3 -bottom-px h-px bg-cyan-600 dark:bg-cyan-400" })) : null] }, to));
                        }) }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(ThemeToggle, {}), _jsx(ButtonLink, { to: "/contact", size: "sm", className: "hidden md:inline-flex", children: "Let's talk" }), _jsx("button", { type: "button", className: "inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden", "aria-label": open ? "Close navigation" : "Open navigation", "aria-expanded": open, "aria-controls": "mobile-navigation", onClick: () => setOpen((value) => !value), children: open ? (_jsx(X, { className: "h-5 w-5", "aria-hidden": "true" })) : (_jsx(Menu, { className: "h-5 w-5", "aria-hidden": "true" })) })] })] }), open ? (_jsx("div", { id: "mobile-navigation", role: "dialog", "aria-modal": "true", "aria-label": "Mobile navigation", className: "border-t border-border bg-background md:hidden", children: _jsxs("nav", { className: "mx-auto flex max-w-wide flex-col gap-1 px-5 py-4", children: [navLinks.map(({ label, to }) => {
                            const active = isActive(to);
                            return (_jsx(Link, { to: to, className: cn("rounded-lg px-3 py-3 text-base font-medium transition-colors", active
                                    ? "bg-secondary text-foreground"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"), children: label }, to));
                        }), _jsx(ButtonLink, { to: "/contact", className: "mt-2 w-full", children: "Let's talk" })] }) })) : null] }));
}
export default Header;
