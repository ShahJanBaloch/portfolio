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
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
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
    if (loading)
        return _jsx("div", { children: "Loading..." });
    if (error)
        return _jsxs("div", { children: ["Error: ", error] });
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Skills - Shah Jan", description: "A list of Shah Jan's technical skills and toolkit.", keywords: "skills, toolkit, frontend, backend, mobile, data, ai, tools" }), _jsx("section", { id: "skills", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5 }, className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "Skills & Toolkit" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "The tools and technologies I use to build things." })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, delay: 0.15 }, className: "mt-8 flex flex-wrap justify-center gap-2", children: categories.map((category) => (_jsx("button", { onClick: () => handleFilter(category), className: `rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 ${activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-secondary-foreground hover:bg-accent"}`, children: category }, category))) }), _jsx(motion.div, { variants: containerVariants, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-100px" }, className: "mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6", children: filteredSkills.map((skill) => (_jsxs(motion.div, { variants: itemVariants, whileHover: { y: -4, scale: 1.02 }, className: "flex flex-col items-center rounded-lg bg-secondary/50 p-4 text-center transition-all duration-300", children: [_jsx("div", { className: "mb-2 text-4xl transition-transform duration-300 group-hover:scale-110", children: iconMap[skill.name] || _jsx("div", { className: "h-8 w-8" }) }), _jsx("h4", { className: "font-semibold", children: skill.name })] }, skill.name))) })] }) })] }));
};
export default Skills;
