import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";
const socialLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/shah-jan44/",
        icon: FaLinkedinIn,
    },
    {
        label: "GitHub",
        href: "https://github.com/ShahJanBaloch",
        icon: FaGithub,
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/923221636023",
        icon: FaWhatsapp,
    },
];
const Footer = () => (_jsxs("footer", { className: "mt-auto border-t border-slate-200 bg-white", children: [_jsxs("div", { className: "container mx-auto flex flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8", children: [_jsxs("div", { children: [_jsx(Link, { to: "/", className: "font-heading text-lg font-bold tracking-tight text-slate-950", children: "Shah Jan" }), _jsx("p", { className: "mt-1 text-sm text-slate-500", children: "Building thoughtful digital experiences." })] }), _jsxs("nav", { className: "flex flex-wrap gap-x-5 gap-y-2 text-sm", "aria-label": "Footer navigation", children: [_jsx("a", { href: "/#education", className: "text-slate-600 hover:text-blue-700", children: "Education" }), _jsx("a", { href: "/#projects", className: "text-slate-600 hover:text-blue-700", children: "Projects" }), _jsx("a", { href: "/#awards", className: "text-slate-600 hover:text-blue-700", children: "Awards" }), _jsx(Link, { to: "/contact", className: "text-slate-600 hover:text-blue-700", children: "Contact" })] }), _jsxs("div", { className: "flex items-center justify-between gap-5 md:justify-end", children: [_jsx("div", { className: "flex gap-3", children: socialLinks.map(({ label, href, icon: Icon }) => (_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer", "aria-label": label, className: "flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700", children: _jsx(Icon, { "aria-hidden": "true" }) }, label))) }), _jsxs("button", { type: "button", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), className: "inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700", children: ["Top ", _jsx(FiArrowUp, { "aria-hidden": "true" })] })] })] }), _jsxs("div", { className: "border-t border-slate-100 py-4 text-center text-xs text-slate-500", children: ["\u00A9 ", new Date().getFullYear(), " Shah Jan"] })] }));
export default Footer;
