import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ArrowUpRight, Code2, GraduationCap, MapPin } from "lucide-react";
const profileImage = "/images/profile.jpg";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { ButtonLink } from "../../components/ui/Button";
import { TechBadge } from "../../components/ui/Badge";
const timeline = [
    {
        year: "2021",
        title: "Started Computer Science",
        body: "Began a BS in Computer Science at the University of Turbat.",
    },
    {
        year: "2022",
        title: "Web foundations",
        body: "HTML, CSS and JavaScript; first responsive pages and a university portal.",
    },
    {
        year: "2023",
        title: "Full-stack engineering",
        body: "React, TypeScript, Node.js and MongoDB; shipped the DTAN marketplace and Baloch-RAAHNUMA.",
    },
    {
        year: "2024",
        title: "Mobile and applied AI",
        body: "Flutter and Dart for mobile products; computer-vision work with OpenCV.",
    },
    {
        year: "2026",
        title: "A year of shipping",
        body: "GuardianX, Baloch Vehicle Service, an NSCT prompt-engineering platform and this portfolio.",
    },
    {
        year: "2027",
        title: "Now",
        body: "Completing the degree and taking on selective collaboration.",
    },
];
const interests = [
    "Full-stack web development",
    "Mobile applications with Flutter",
    "Applied AI and computer vision",
    "Prompt engineering and AI communication",
    "Clean architecture and maintainable code",
    "Opportunity platforms for underserved communities",
];
const principles = [
    {
        title: "Start from the problem",
        body: "Define the user and the constraint before writing code. Most bugs are requirements discovered late.",
    },
    {
        title: "Ship in small steps",
        body: "Working software in production beats a perfect plan. Iterate with feedback.",
    },
    {
        title: "Keep it readable",
        body: "Code is read far more than it is written. Naming and structure matter more than cleverness.",
    },
    {
        title: "Document the why",
        body: "Decisions, trade-offs and setup steps live next to the code so the next developer — including future me — can move fast.",
    },
];
export function About() {
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "About | Shah Jan \u2014 Full-Stack, Mobile & AI Engineer", description: "Background, education and development journey of Shah Jan, full-stack, mobile and AI engineer based in Turbat, Pakistan.", keywords: "about, background, education, journey, shah jan, full-stack, mobile engineer, AI engineer" }), _jsx(Section, { id: "about-hero", className: "pt-4 sm:pt-8", children: _jsxs("div", { className: "grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400", children: "About" }), _jsx("h1", { className: "mt-4 text-4xl font-semibold tracking-tight sm:text-5xl", children: "Engineering with a regional focus." }), _jsx("p", { className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground", children: "I'm Shah Jan, a full-stack, mobile and AI engineer based in Turbat, Pakistan, and a BS Computer Science student at the University of Turbat. I build web platforms, mobile products and applied AI systems that solve real problems for real users." })] }), _jsxs("div", { className: "flex items-end gap-6", children: [_jsx("div", { className: "aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-border bg-secondary sm:w-48", children: _jsx("img", { src: profileImage, alt: "Portrait of Shah Jan", className: "h-full w-full object-cover", loading: "lazy", decoding: "async" }) }), _jsxs("dl", { className: "flex-1 space-y-3 text-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(GraduationCap, { className: "h-4 w-4 text-cyan-700 dark:text-cyan-400", "aria-hidden": "true" }), _jsxs("div", { children: [_jsx("dt", { className: "text-muted-foreground", children: "Education" }), _jsx("dd", { className: "font-medium text-foreground", children: "BS Computer Science" })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(MapPin, { className: "h-4 w-4 text-cyan-700 dark:text-cyan-400", "aria-hidden": "true" }), _jsxs("div", { children: [_jsx("dt", { className: "text-muted-foreground", children: "Location" }), _jsx("dd", { className: "font-medium text-foreground", children: "Turbat, Pakistan" })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Code2, { className: "h-4 w-4 text-cyan-700 dark:text-cyan-400", "aria-hidden": "true" }), _jsxs("div", { children: [_jsx("dt", { className: "text-muted-foreground", children: "Focus" }), _jsx("dd", { className: "font-medium text-foreground", children: "Web \u00B7 Mobile \u00B7 AI" })] })] })] })] })] }) }), _jsx(Section, { id: "about-body", className: "border-t border-border", children: _jsxs("div", { className: "grid gap-12 md:grid-cols-2", children: [_jsxs("div", { children: [_jsx(SectionHeading, { eyebrow: "Background", title: "Who I am.", description: "A brief introduction to my background and professional interests." }), _jsxs("div", { className: "space-y-4 text-base leading-relaxed text-muted-foreground", children: [_jsx("p", { children: "I'm Shah Jan, a full-stack, mobile and AI engineer based in Turbat, Balochistan, Pakistan, and a BS Computer Science student at the University of Turbat. I design and implement end-to-end software solutions \u2014 from React and TypeScript frontends to Node.js and Python backends, from Flutter mobile experiences to applied AI systems with computer vision." }), _jsx("p", { children: "My work is grounded in the region I come from. Projects like DTAN (a marketplace for Balochi artisans) and Baloch-RAAHNUMA (an opportunities platform for Balochistan youth) exist because I wanted the technology to serve the people around me, not just showcase skills." }), _jsx("p", { children: "I focus on building production-ready applications with clear architecture and maintainable code, and on learning in public through open-source repositories." })] })] }), _jsxs("div", { children: [_jsx(SectionHeading, { eyebrow: "Approach", title: "How I work.", description: "A few principles I keep returning to." }), _jsx("div", { className: "space-y-4", children: principles.map((principle) => (_jsxs("div", { className: "rounded-xl border border-border bg-card p-5", children: [_jsx("h3", { className: "text-sm font-semibold text-foreground", children: principle.title }), _jsx("p", { className: "mt-1.5 text-sm leading-relaxed text-muted-foreground", children: principle.body })] }, principle.title))) })] })] }) }), _jsxs(Section, { id: "journey", className: "border-t border-border bg-secondary/30", children: [_jsx(SectionHeading, { eyebrow: "Journey", title: "Development timeline.", description: "How the focus has moved from fundamentals to products." }), _jsx("ol", { className: "relative border-l border-border pl-6 sm:pl-8", children: timeline.map((item) => (_jsxs("li", { className: "relative pb-8 last:pb-0", children: [_jsx("span", { "aria-hidden": "true", className: "absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-cyan-600 dark:bg-cyan-400" }), _jsxs("div", { className: "flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6", children: [_jsx("span", { className: "text-sm font-medium text-cyan-700 dark:text-cyan-400", children: item.year }), _jsxs("div", { children: [_jsx("h3", { className: "text-base font-semibold text-foreground", children: item.title }), _jsx("p", { className: "mt-1 text-sm leading-relaxed text-muted-foreground", children: item.body })] })] })] }, item.year))) })] }), _jsxs(Section, { id: "interests", className: "border-t border-border", children: [_jsx(SectionHeading, { eyebrow: "Interests", title: "Areas of study and practice.", description: "Research categories I am actively exploring \u2014 described as interests, not claims of expertise." }), _jsx("div", { className: "flex flex-wrap gap-2", children: interests.map((interest) => (_jsx(TechBadge, { children: interest }, interest))) }), _jsx("div", { className: "mt-8", children: _jsxs(ButtonLink, { to: "/skills", variant: "outline", size: "sm", children: ["See the full toolkit", _jsx(ArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] }) })] }), _jsx(Section, { id: "about-cta", className: "border-t border-border", children: _jsxs("div", { className: "flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-semibold tracking-tight", children: "Want to know more?" }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "The projects page has the full record of what I've shipped." })] }), _jsxs(ButtonLink, { to: "/projects", size: "sm", children: ["View projects", _jsx(ArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] })] }) })] }));
}
export default About;
