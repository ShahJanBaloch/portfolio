import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCode } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";
const categories = ["All", "Web", "Mobile", "AI/IoT"];
const staggerContainer = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08 },
    },
};
const itemFadeIn = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};
const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await axios.get("/api/projects");
                const projectData = response.data.data;
                setProjects(projectData);
                setFilteredProjects(projectData);
            }
            catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch projects");
            }
            finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);
    const handleFilter = (category) => {
        setActiveCategory(category);
        if (category === "All") {
            setFilteredProjects(projects);
        }
        else {
            setFilteredProjects(projects.filter((project) => project.category === category));
        }
    };
    if (loading) {
        return (_jsx("div", { className: "flex items-center justify-center py-24", children: _jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [_jsx("div", { className: "h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" }), _jsx("span", { className: "text-sm", children: "Loading projects\u2026" })] }) }));
    }
    if (error) {
        return (_jsx("div", { className: "rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive m-6", role: "alert", children: error }));
    }
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Projects - Shah Jan", description: "A selection of Shah Jan's work, from web apps to mobile solutions.", keywords: "projects, web, mobile, ai, iot, portfolio" }), _jsx("section", { id: "projects", className: "py-16 sm:py-20", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, ease: "easeOut" }, className: "mb-10 text-center", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-primary", children: "Work" }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: "Projects" }), _jsx("p", { className: "mt-3 text-base text-muted-foreground max-w-2xl mx-auto", children: "A selection of my work, from web apps to mobile solutions." })] }), _jsx(motion.div, { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.1 }, className: "mb-10 flex flex-wrap justify-center gap-2", children: categories.map((category) => (_jsx("button", { onClick: () => handleFilter(category), className: `rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"}`, children: category }, category))) }), _jsx(motion.div, { variants: staggerContainer, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: filteredProjects.map((project) => (_jsxs(motion.article, { variants: itemFadeIn, className: "group flex flex-col overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all hover:border-primary/30 hover-lift", children: [project.thumbnail && (_jsx("div", { className: "overflow-hidden", children: _jsx("img", { src: project.thumbnail, alt: project.name, className: "h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105" }) })), _jsxs("div", { className: "flex flex-1 flex-col p-5", children: [_jsxs("div", { className: "mb-3 flex items-center justify-between", children: [_jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10", children: _jsx(FiCode, { className: "h-4.5 w-4.5 text-primary", "aria-hidden": "true" }) }), _jsx("span", { className: "text-xs text-muted-foreground", children: project.category.replace("-", " / ") })] }), _jsx("h3", { className: "text-lg font-semibold text-foreground", children: project.name }), _jsx("p", { className: "mt-2 flex-1 text-sm text-muted-foreground leading-relaxed", children: project.summary }), _jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: project.technologies.slice(0, 4).map((tech) => (_jsx("span", { className: "rounded-md bg-primary/10 px-2 py-1 text-xs text-primary", children: tech }, tech))) }), _jsxs(Link, { to: `/projects/${project.slug}`, className: "mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:opacity-80", children: ["View ", _jsx(FiArrowUpRight, { className: "h-4 w-4", "aria-hidden": "true" })] })] })] }, project.slug))) })] }) })] }));
};
export default Projects;
