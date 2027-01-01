import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
import { DiHtml5, DiCss3, DiJavascript1, DiReact, DiNodejs, DiMongodb, DiGit, DiGithubBadge, DiDotnet, } from "react-icons/di";
import { SiTailwindcss, SiTypescript, SiVuedotjs, SiFastapi, SiDjango, SiFlutter, SiDart, SiMysql, SiPostgresql, SiSupabase, SiOpencv, SiVercel, SiArduino, } from "react-icons/si";
const iconMap = {
    HTML: _jsx(DiHtml5, {}),
    CSS: _jsx(DiCss3, {}),
    "Tailwind CSS": _jsx(SiTailwindcss, {}),
    JavaScript: _jsx(DiJavascript1, {}),
    TypeScript: _jsx(SiTypescript, {}),
    React: _jsx(DiReact, {}),
    "Vue.js": _jsx(SiVuedotjs, {}),
    "Node.js": _jsx(DiNodejs, {}),
    "Express.js": _jsx(DiNodejs, {}),
    FastAPI: _jsx(SiFastapi, {}),
    Django: _jsx(SiDjango, {}),
    "ASP.NET Core": _jsx(DiDotnet, {}),
    Flutter: _jsx(SiFlutter, {}),
    Dart: _jsx(SiDart, {}),
    MongoDB: _jsx(DiMongodb, {}),
    MySQL: _jsx(SiMysql, {}),
    PostgreSQL: _jsx(SiPostgresql, {}),
    Supabase: _jsx(SiSupabase, {}),
    "LLM/RAG": null,
    "Vector Search": null,
    "Agentic Workflows": null,
    OpenCV: _jsx(SiOpencv, {}),
    Git: _jsx(DiGit, {}),
    GitHub: _jsx(DiGithubBadge, {}),
    Vercel: _jsx(SiVercel, {}),
    Arduino: _jsx(SiArduino, {}),
};
const categories = [
    "All",
    "Frontend",
    "Backend",
    "Mobile",
    "Data",
    "AI",
    "Tools",
];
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
const Skills = () => {
    const [skills, setSkills] = useState([]);
    const [filteredSkills, setFilteredSkills] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const response = await axios.get("/api/skills");
                const skillData = response.data.data;
                setSkills(skillData);
                setFilteredSkills(skillData);
            }
            catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch skills");
            }
            finally {
                setLoading(false);
            }
        };
        fetchSkills();
    }, []);
    const handleFilter = (category) => {
        setActiveCategory(category);
        if (category === "All") {
            setFilteredSkills(skills);
        }
        else {
            setFilteredSkills(skills.filter((skill) => skill.category === category));
        }
    };
    if (loading) {
        return (_jsx("div", { className: "flex items-center justify-center py-24", children: _jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [_jsx("div", { className: "h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" }), _jsx("span", { className: "text-sm", children: "Loading skills\u2026" })] }) }));
    }
    if (error) {
        return (_jsx("div", { className: "rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive m-6", role: "alert", children: error }));
    }
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Skills - Shah Jan", description: "A list of Shah Jan's technical skills and toolkit.", keywords: "skills, toolkit, frontend, backend, mobile, data, ai, tools" }), _jsx("section", { id: "skills", className: "py-16 sm:py-20", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, ease: "easeOut" }, className: "mb-10 text-center", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-primary", children: "Toolkit" }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: "Skills" }), _jsx("p", { className: "mt-3 text-base text-muted-foreground max-w-2xl mx-auto", children: "The tools and technologies I use to build things." })] }), _jsx(motion.div, { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: 0.1 }, className: "mb-10 flex flex-wrap justify-center gap-2", children: categories.map((category) => (_jsx("button", { onClick: () => handleFilter(category), className: `rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"}`, children: category }, category))) }), _jsx(motion.div, { variants: staggerContainer, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, className: "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6", children: filteredSkills.map((skill) => (_jsxs(motion.article, { variants: itemFadeIn, whileHover: { y: -3 }, className: "flex flex-col items-center rounded-xl border border-border bg-secondary/30 p-5 text-center transition-all duration-300 hover:border-primary/30 hover-lift", children: [_jsx("div", { className: "mb-3 text-3xl text-muted-foreground transition-colors duration-300 group-hover:text-primary", children: iconMap[skill.name] || _jsx("div", { className: "h-8 w-8" }) }), _jsx("h4", { className: "text-sm font-medium text-foreground", children: skill.name })] }, skill.name))) })] }) })] }));
};
export default Skills;
