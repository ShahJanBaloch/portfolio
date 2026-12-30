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
    const linkClass = (href) => `rounded-full px-3 py-2 text-sm font-medium transition-colors ${isActive(href)
        ? "bg-blue-50 text-blue-800"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`;
    return (_jsxs("header", { className: "sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md", children: [_jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex h-[4.5rem] items-center justify-between", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-slate-950", children: [_jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-sm text-white", children: "SJ" }), "Shah Jan"] }), _jsxs("nav", { className: "hidden items-center gap-1 md:flex", "aria-label": "Main navigation", children: [navLinks.map((link) => (_jsx(Link, { to: link.href, className: linkClass(link.href), children: link.name }, link.name))), _jsx(ThemeToggle, {})] }), _jsxs("div", { className: "flex items-center gap-2 md:hidden", children: [_jsx(ThemeToggle, {}), _jsx("button", { type: "button", onClick: () => setIsOpen(!isOpen), className: "inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700", "aria-label": isOpen ? "Close main menu" : "Open main menu", "aria-expanded": isOpen, "aria-controls": "mobile-navigation", children: isOpen ? (_jsx(FiX, { className: "h-5 w-5", "aria-hidden": "true" })) : (_jsx(FiMenu, { className: "h-5 w-5", "aria-hidden": "true" })) })] })] }) }), isOpen && (_jsx("nav", { id: "mobile-navigation", className: "border-t border-slate-200 bg-white px-4 py-3 md:hidden", "aria-label": "Mobile navigation", children: _jsx("div", { className: "mx-auto flex max-w-6xl flex-col gap-1", children: navLinks.map((link) => (_jsx(Link, { to: link.href, onClick: () => setIsOpen(false), className: linkClass(link.href), children: link.name }, link.name))) }) }))] }));
};
export default Header;
