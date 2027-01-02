import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { Code2, Search } from "lucide-react";
import { motion } from "framer-motion";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { LoadingState, ErrorState, EmptyState } from "../../components/ui/States";
import { useSkills } from "../../hooks/useSkills";
import { cn } from "../../lib/utils";
const categoryLabels = {
    frontend: "Frontend",
    backend: "Backend",
    mobile: "Mobile",
    data: "Data",
    ai: "AI & ML",
    tools: "Tools",
};
const categoryOrder = [
    "frontend",
    "backend",
    "mobile",
    "data",
    "ai",
    "tools",
];
export function Skills() {
    const { skills, loading, error, reload } = useSkills();
    const [activeCategory, setActiveCategory] = useState("All");
    const [query, setQuery] = useState("");
    const categories = useMemo(() => {
        const present = new Set(skills.map((skill) => skill.category));
        return ["All", ...categoryOrder.filter((category) => present.has(category))];
    }, [skills]);
    const filtered = useMemo(() => {
        return skills.filter((skill) => {
            const matchesCategory = activeCategory === "All" || skill.category === activeCategory;
            const matchesQuery = query.trim() === "" ||
                skill.name.toLowerCase().includes(query.trim().toLowerCase());
            return matchesCategory && matchesQuery;
        });
    }, [skills, activeCategory, query]);
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Skills | Shah Jan", description: "The tools and technologies Shah Jan uses to build web platforms, mobile applications and AI systems.", keywords: "skills, toolkit, frontend, backend, mobile, data, ai, tools" }), _jsxs(Section, { id: "skills", className: "pt-4 sm:pt-8", children: [_jsx(SectionHeading, { eyebrow: "Toolkit", title: "Skills and technologies.", description: "Grouped by discipline. Each one is tied to shipped work rather than a checklist." }), _jsxs("div", { className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [_jsx("div", { className: "flex flex-wrap gap-2", children: categories.map((category) => (_jsx("button", { type: "button", onClick: () => setActiveCategory(category), className: cn("rounded-lg px-3.5 py-2 text-sm font-medium transition-colors", activeCategory === category
                                        ? "bg-foreground text-background dark:bg-white dark:text-black"
                                        : "bg-secondary text-muted-foreground hover:text-foreground"), children: category === "All" ? "All" : categoryLabels[category] }, category))) }), _jsxs("div", { className: "relative w-full sm:w-64", children: [_jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground", "aria-hidden": "true" }), _jsx("input", { type: "search", value: query, onChange: (event) => setQuery(event.target.value), placeholder: "Search skills", "aria-label": "Search skills", className: "w-full rounded-lg border border-border bg-secondary/60 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none" })] })] }), _jsx("div", { className: "mt-8", children: loading ? (_jsx(LoadingState, { label: "Loading skills\u2026" })) : error ? (_jsx(ErrorState, { title: "Skills unavailable", description: error, onRetry: reload })) : filtered.length === 0 ? (_jsx(EmptyState, { icon: Code2, title: "No skills match", description: "Try a different category or search term, or check back once skills are published." })) : (_jsx(motion.div, { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, variants: {
                                hidden: {},
                                show: { transition: { staggerChildren: 0.04 } },
                            }, className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6", children: filtered.map((skill) => (_jsxs(motion.article, { variants: {
                                    hidden: { opacity: 0, y: 12 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
                                }, whileHover: { y: -3 }, className: "flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-colors hover:border-cyan-500/40", children: [_jsx("span", { className: "text-2xl text-muted-foreground", children: _jsx(Code2, { className: "h-6 w-6", "aria-hidden": "true" }) }), _jsx("h3", { className: "text-sm font-medium text-foreground", children: skill.name }), _jsx("span", { className: "text-[11px] uppercase tracking-[0.16em] text-muted-foreground", children: categoryLabels[skill.category] })] }, skill._id))) })) }), !loading && !error && skills.length > 0 ? (_jsxs("p", { className: "mt-8 text-center text-xs text-muted-foreground", children: [skills.length, " technologies across ", new Set(skills.map((s) => s.category)).size, " ", "disciplines."] })) : null] })] }));
}
export default Skills;
