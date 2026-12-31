import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCode } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import profileImage from "../../../../profile images/Shah Jan Profile Pic.jpg";
import MetaTag from "../../components/MetaTag";
import { useTypewriter } from "../../hooks/useTypewriter";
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
const typewriterPhrases = ["Full-Stack Engineer", "Flutter Developer", "AI Integrator"];
const SectionHeading = ({ eyebrow, title, description, }) => (_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.6, ease: "easeOut" }, className: "mb-12", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground", children: eyebrow }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: title }), _jsx("p", { className: "mt-3 text-muted-foreground", children: description })] }));
const staggerContainer = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1 },
    },
};
const itemFadeIn = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
export const Hero = () => {
    const [profileImageAvailable, setProfileImageAvailable] = useState(true);
    const [projects, setProjects] = useState([]);
    const [certificates, setCertificates] = useState([]);
    const [projectsLoading, setProjectsLoading] = useState(true);
    const [certificatesLoading, setCertificatesLoading] = useState(true);
    const [projectsError, setProjectsError] = useState(false);
    const [certificatesError, setCertificatesError] = useState(false);
    const { displayText, showCursor } = useTypewriter({ phrases: typewriterPhrases });
    useEffect(() => {
        axios
            .get("/api/projects")
            .then((response) => {
            if (!Array.isArray(response.data.data)) {
                throw new Error("Projects response did not contain a list");
            }
            setProjects(response.data.data.slice(0, 3));
        })
            .catch(() => setProjectsError(true))
            .finally(() => setProjectsLoading(false));
        axios
            .get("/api/certificates")
            .then((response) => {
            if (!Array.isArray(response.data.data)) {
                throw new Error("Certificates response did not contain a list");
            }
            setCertificates(response.data.data.slice(0, 3));
        })
            .catch(() => setCertificatesError(true))
            .finally(() => setCertificatesLoading(false));
    }, []);
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Shah Jan | Full-Stack, Mobile & AI Engineer", description: "Full-stack developer and Computer Science student at the University of Turbat. Building web platforms, mobile apps, and AI integrations.", keywords: "Shah Jan, full-stack developer, mobile engineer, AI engineer, React, TypeScript, Flutter, portfolio" }), _jsx("section", { id: "home", className: "scroll-mt-20 py-16 sm:py-24 lg:py-32", "aria-labelledby": "home-title", children: _jsx("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: _jsxs(motion.div, { initial: "hidden", animate: "show", variants: staggerContainer, className: "flex flex-col-reverse items-center gap-12 md:flex-row md:items-start md:gap-16", children: [_jsxs(motion.div, { variants: itemFadeIn, className: "flex-1 text-center md:text-left", children: [_jsx("h1", { id: "home-title", className: "text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl", children: _jsx("span", { className: "text-gradient-animated", children: "Shah Jan" }) }), _jsxs("p", { className: "mt-4 text-xl text-muted-foreground h-8", children: [displayText, _jsx("span", { className: `${showCursor ? "opacity-100" : "opacity-0"} transition-opacity`, children: "|" })] }), _jsx(motion.p, { variants: itemFadeIn, className: "mt-6 max-w-xl text-muted-foreground", children: "I build web platforms, mobile applications, and AI integrations. Clean code, thoughtful design, and practical solutions." }), _jsxs(motion.div, { variants: itemFadeIn, className: "mt-8 flex flex-wrap justify-center gap-4 md:justify-start", children: [_jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90", children: ["View Projects ", _jsx(FiArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] }), _jsx(Link, { to: "/contact", className: "inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-secondary", children: "Contact" })] }), _jsx(motion.div, { variants: itemFadeIn, className: "mt-8 flex justify-center gap-4 md:justify-start", children: socialLinks.map(({ label, href, icon: Icon }) => (_jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer", "aria-label": label, className: "flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-foreground", children: _jsx(Icon, { className: "h-5 w-5", "aria-hidden": "true" }) }, label))) })] }), _jsx(motion.div, { variants: itemFadeIn, className: "relative flex-shrink-0", children: _jsx("div", { className: "relative h-64 w-64 overflow-hidden rounded-2xl bg-secondary sm:h-80 sm:w-80 float-subtle", children: profileImageAvailable ? (_jsx("img", { src: profileImage, alt: "Portrait of Shah Jan", className: "h-full w-full object-cover", onError: () => setProfileImageAvailable(false) })) : (_jsx("div", { className: "flex h-full w-full items-center justify-center text-6xl font-bold", role: "img", "aria-label": "Profile photo placeholder for Shah Jan", children: "SJ" })) }) })] }) }) }), _jsx("section", { id: "education", className: "scroll-mt-20 border-t border-border py-16 sm:py-24", "aria-labelledby": "education-title", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsx(SectionHeading, { eyebrow: "Education", title: "Background", description: "Learning the fundamentals behind every line of code." }), _jsxs(motion.article, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.1 }, className: "flex flex-col gap-4 rounded-xl border border-border p-6 sm:flex-row sm:items-center hover-lift", children: [_jsx("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary", children: _jsx(FiBookOpen, { className: "h-6 w-6 text-muted-foreground", "aria-hidden": "true" }) }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "2021 \u2014 Present" }), _jsx("h3", { id: "education-title", className: "text-xl font-semibold text-foreground", children: "BS in Computer Science" }), _jsx("p", { className: "text-muted-foreground", children: "University of Turbat" })] })] })] }) }), _jsx("section", { id: "projects", className: "scroll-mt-20 border-t border-border py-16 sm:py-24", "aria-labelledby": "projects-title", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsx(SectionHeading, { eyebrow: "Work", title: "Selected Projects", description: "Things I've built and shipped." }), _jsx("h2", { id: "projects-title", className: "sr-only", children: "Selected projects" }), projectsLoading ? (_jsx("p", { className: "text-sm text-muted-foreground", role: "status", children: "Loading projects\u2026" })) : projectsError ? (_jsxs("p", { className: "rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive", role: "alert", children: ["Projects couldn't be loaded right now. Please try again later or visit the", " ", _jsx(Link, { className: "font-medium underline", to: "/projects", children: "projects page" }), "."] })) : projects.length > 0 ? (_jsx(motion.div, { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, variants: staggerContainer, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: projects.map((project) => (_jsxs(motion.article, { variants: itemFadeIn, className: "group flex flex-col rounded-xl border border-border p-6 transition-all hover:border-foreground/20 hover-lift", children: [_jsx("div", { className: "mb-4 flex items-center justify-between", children: _jsx("span", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-secondary", children: _jsx(FiCode, { className: "h-5 w-5 text-muted-foreground", "aria-hidden": "true" }) }) }), _jsx("p", { className: "text-xs text-muted-foreground", children: project.category.replace("-", " / ") }), _jsx("h3", { className: "mt-2 text-lg font-semibold text-foreground", children: project.title }), _jsx("p", { className: "mt-2 flex-1 text-sm text-muted-foreground", children: project.shortDescription }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: project.technologies.slice(0, 3).map((technology) => (_jsx("span", { className: "rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground", children: technology }, technology))) }), _jsxs(Link, { to: `/projects/${project.slug}`, className: "mt-6 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:opacity-80", children: ["View ", _jsx(FiArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] })] }, project._id))) })) : (_jsxs("div", { className: "rounded-xl border border-dashed border-border p-8 text-center", children: [_jsx("p", { className: "font-medium text-foreground", children: "New work is on the way." }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Visit the projects page to see the full portfolio." }), _jsxs(Link, { to: "/projects", className: "mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:opacity-80", children: ["Browse Projects ", _jsx(FiArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] })] }))] }) }), _jsx("section", { id: "awards", className: "scroll-mt-20 border-t border-border py-16 sm:py-24", "aria-labelledby": "awards-title", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsx(SectionHeading, { eyebrow: "Recognition", title: "Certificates", description: "Milestones and learning achievements." }), _jsx("h2", { id: "awards-title", className: "sr-only", children: "Awards and certificates" }), certificatesLoading ? (_jsx("p", { className: "text-sm text-muted-foreground", role: "status", children: "Loading certificates\u2026" })) : certificatesError ? (_jsxs("p", { className: "rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive", role: "alert", children: ["Certificates couldn't be loaded right now. Please try again later or visit the", " ", _jsx(Link, { className: "font-medium underline", to: "/certificates", children: "certificates page" }), "."] })) : certificates.length > 0 ? (_jsx(motion.div, { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, variants: staggerContainer, className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3", children: certificates.map((certificate) => (_jsxs(motion.article, { variants: itemFadeIn, className: "flex gap-4 rounded-xl border border-border p-5 transition-all hover:border-foreground/20 hover-lift", children: [_jsx("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary", children: _jsx(FiAward, { className: "h-5 w-5 text-muted-foreground", "aria-hidden": "true" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("h3", { className: "font-semibold text-foreground", children: certificate.title }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: certificate.issuer }), _jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: certificate.date }), _jsxs("a", { href: certificate.url, target: "_blank", rel: "noopener noreferrer", className: "mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:opacity-80", children: ["View ", _jsx(FiArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] })] })] }, certificate._id))) })) : (_jsxs("div", { className: "rounded-xl border border-dashed border-border p-8 text-center", children: [_jsx("p", { className: "font-medium text-foreground", children: "Achievements will appear here soon." }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Check back for new certificates and awards." })] }))] }) })] }));
};
export default Hero;
