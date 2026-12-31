import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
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
const Footer = () => (_jsx("footer", { className: "mt-auto border-t border-border bg-background", children: _jsxs("div", { className: "container mx-auto px-4 py-12 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "flex flex-col gap-8 md:flex-row md:items-start md:justify-between", children: [_jsxs("div", { className: "max-w-xs", children: [_jsx(Link, { to: "/", className: "text-lg font-semibold tracking-tight text-foreground", children: "Shah Jan" }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Full-Stack, Mobile & AI Engineer." })] }), _jsxs("nav", { className: "grid grid-cols-2 gap-8 sm:grid-cols-3", "aria-label": "Footer navigation", children: [_jsxs("div", { className: "flex flex-col gap-3", children: [_jsx("p", { className: "text-sm font-medium text-foreground", children: "Navigation" }), _jsx(Link, { to: "/", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Home" }), _jsx(Link, { to: "/about", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "About" }), _jsx(Link, { to: "/projects", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Projects" })] }), _jsxs("div", { className: "flex flex-col gap-3", children: [_jsx("p", { className: "text-sm font-medium text-foreground", children: "More" }), _jsx(Link, { to: "/skills", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Skills" }), _jsx(Link, { to: "/certificates", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Certificates" }), _jsx(Link, { to: "/contact", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Contact" })] })] }), _jsx("div", { className: "flex items-start gap-3", children: socialLinks.map(({ label, href, icon: Icon }) => (_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer", "aria-label": label, className: "flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-foreground", children: _jsx(Icon, { className: "h-5 w-5", "aria-hidden": "true" }) }, label))) })] }), _jsx("div", { className: "mt-12 border-t border-border pt-8", children: _jsxs("p", { className: "text-xs text-muted-foreground", children: ["\u00A9 ", new Date().getFullYear(), " Shah Jan. All rights reserved."] }) })] }) }));
export default Footer;
