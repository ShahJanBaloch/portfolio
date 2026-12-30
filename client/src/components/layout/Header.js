import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../ui/ThemeToggle";
const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Certificates", href: "/certificates" },
    { name: "Contact", href: "/contact" },
];
const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = (href) => {
        if (href === "/") {
            return location.pathname === "/";
        }
        return location.pathname.startsWith(href);
    };
    const linkClass = (href) => `rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive(href)
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`;
    return (_jsxs("header", { className: "sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md transition-colors duration-300", children: [_jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex h-[4.5rem] items-center justify-between", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-foreground transition-colors duration-300", children: [_jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm text-primary-foreground transition-colors duration-300", children: "SJ" }), "Shah Jan"] }), _jsxs("nav", { className: "hidden items-center gap-1 md:flex", "aria-label": "Main navigation", children: [navLinks.map((link) => (_jsx(Link, { to: link.href, className: linkClass(link.href), children: link.name }, link.name))), _jsx(ThemeToggle, {})] }), _jsxs("div", { className: "flex items-center gap-2 md:hidden", children: [_jsx(ThemeToggle, {}), _jsx("button", { type: "button", onClick: () => setIsOpen(!isOpen), className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "aria-label": isOpen ? "Close main menu" : "Open main menu", "aria-expanded": isOpen, "aria-controls": "mobile-navigation", children: isOpen ? (_jsx(FiX, { className: "h-5 w-5", "aria-hidden": "true" })) : (_jsx(FiMenu, { className: "h-5 w-5", "aria-hidden": "true" })) })] })] }) }), isOpen && (_jsx("nav", { id: "mobile-navigation", className: "border-t border-border bg-background px-4 py-3 md:hidden transition-colors duration-300", "aria-label": "Mobile navigation", children: _jsx("div", { className: "mx-auto flex max-w-6xl flex-col gap-1", children: navLinks.map((link) => (_jsx(Link, { to: link.href, onClick: () => setIsOpen(false), className: linkClass(link.href), children: link.name }, link.name))) }) }))] }));
};
export default Header;
