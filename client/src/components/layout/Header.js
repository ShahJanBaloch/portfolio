import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useScrambleText } from "../../hooks/useScrambleText";
const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Certificates", path: "/certificates" },
    { name: "Contact", path: "/contact" },
];
const ScrambledNavLink = ({ link, isActive, }) => {
    const { displayText, handlers } = useScrambleText(link.name);
    return (_jsx(NavLink, { to: link.path, className: `rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
            ? "bg-primary text-primary-foreground"
            : "text-foreground hover:bg-accent hover:text-accent-foreground"}`, "aria-label": link.name, ...handlers, children: displayText }));
};
const MobileScrambledNavLink = ({ link, isActive, onClick, }) => {
    const { displayText, handlers } = useScrambleText(link.name);
    return (_jsx(NavLink, { to: link.path, onClick: onClick, className: `block rounded-md px-3 py-2 text-base font-medium transition-colors ${isActive
            ? "bg-primary text-primary-foreground"
            : "text-foreground hover:bg-accent hover:text-accent-foreground"}`, "aria-label": link.name, ...handlers, children: displayText }));
};
const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (_jsxs("header", { className: "sticky top-0 z-50 bg-background/80 backdrop-blur-sm", children: [_jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "flex h-16 items-center justify-between", children: [_jsx("div", { className: "flex-shrink-0", children: _jsx(NavLink, { to: "/", className: "font-heading text-2xl font-bold", children: "Shah Jan" }) }), _jsx("div", { className: "hidden md:block", children: _jsxs("nav", { className: "flex items-center space-x-4", children: [navLinks.map((link) => (_jsx(ScrambledNavLink, { link: link, isActive: false }, link.name))), _jsx(ThemeToggle, {})] }) }), _jsx("div", { className: "-mr-2 flex md:hidden", children: _jsxs("button", { onClick: () => setIsOpen(!isOpen), className: "inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary", children: [_jsx("span", { className: "sr-only", children: "Open main menu" }), isOpen ? (_jsx(FiX, { className: "block h-6 w-6" })) : (_jsx(FiMenu, { className: "block h-6 w-6" }))] }) })] }) }), isOpen && (_jsx("div", { className: "md:hidden", children: _jsx("div", { className: "space-y-1 px-2 pb-3 pt-2 sm:px-3", children: navLinks.map((link) => (_jsx(MobileScrambledNavLink, { link: link, isActive: false, onClick: () => setIsOpen(false) }, link.name))) }) }))] }));
};
export default Header;
