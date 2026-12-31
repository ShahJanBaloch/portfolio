import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useScrambleText } from "../../hooks/useScrambleText";
const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Certificates", href: "/certificates" },
    { name: "Contact", href: "/contact" },
];
const NavLink = ({ name, href, isActive }) => {
    const { displayText, handlers } = useScrambleText(name);
    return (_jsx(Link, { to: href, ...handlers, "aria-label": name, className: `px-4 py-2 text-sm font-medium transition-all duration-200 ${isActive
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"}`, children: displayText }));
};
const MobileNavLink = ({ name, href, isActive, onClick }) => {
    const { displayText, handlers } = useScrambleText(name);
    return (_jsx(Link, { to: href, onClick: onClick, ...handlers, "aria-label": name, className: `rounded-lg px-4 py-3 text-sm font-medium transition-all ${isActive ? "text-foreground bg-accent" : "text-muted-foreground hover:text-foreground"}`, children: displayText }));
};
const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isActive = (href) => {
        if (href === "/") {
            return location.pathname === "/";
        }
        return location.pathname.startsWith(href);
    };
    return (_jsxs("header", { className: "fixed top-0 z-50 w-full glass border-b border-border", children: [_jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex h-16 items-center justify-between", children: [_jsx(Link, { to: "/", className: "flex items-center gap-2 font-medium text-foreground transition-opacity hover:opacity-80", children: _jsx("span", { className: "text-lg font-semibold tracking-tight", children: "SJ" }) }), _jsxs("nav", { className: "hidden items-center gap-1 md:flex", "aria-label": "Main navigation", children: [navLinks.map((link) => (_jsx(NavLink, { name: link.name, href: link.href, isActive: isActive(link.href) }, link.name))), _jsx("div", { className: "ml-2 pl-2 border-l border-border", children: _jsx(ThemeToggle, {}) })] }), _jsxs("div", { className: "flex items-center gap-2 md:hidden", children: [_jsx(ThemeToggle, {}), _jsx("button", { type: "button", onClick: () => setIsOpen(!isOpen), className: "inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground", "aria-label": isOpen ? "Close main menu" : "Open main menu", "aria-expanded": isOpen, "aria-controls": "mobile-navigation", children: isOpen ? _jsx(FiX, { className: "h-5 w-5", "aria-hidden": "true" }) : _jsx(FiMenu, { className: "h-5 w-5", "aria-hidden": "true" }) })] })] }) }), isOpen && (_jsx("nav", { id: "mobile-navigation", className: "absolute top-full left-0 right-0 glass border-b border-border px-4 py-4 md:hidden", "aria-label": "Mobile navigation", children: _jsx("div", { className: "flex flex-col gap-1", children: navLinks.map((link) => (_jsx(MobileNavLink, { name: link.name, href: link.href, isActive: isActive(link.href), onClick: () => setIsOpen(false) }, link.name))) }) }))] }));
};
export default Header;
