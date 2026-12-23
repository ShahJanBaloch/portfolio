import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import MetaTag from "../../components/MetaTag";
const categories = ["All", "Web", "Mobile", "AI/IoT"];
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
                setProjects(response.data.data);
                setFilteredProjects(response.data.data);
            }
            catch (err) {
                setError(err);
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
    if (loading)
        return _jsx("div", { children: "Loading..." });
    if (error)
        return _jsxs("div", { children: ["Error: ", error.message] });
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Projects - Shah Jan", description: "A selection of Shah Jan's work, from web apps to mobile solutions.", keywords: "projects, web, mobile, ai, iot, portfolio" }), _jsx("section", { id: "projects", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 }, className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "My Projects" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "A selection of my work, from web apps to mobile solutions." })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: 0.2 }, className: "mt-8 flex flex-wrap justify-center gap-2", children: categories.map((category) => (_jsx("button", { onClick: () => handleFilter(category), className: `rounded-md px-4 py-2 text-sm font-medium transition-colors ${activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-secondary-foreground hover:bg-accent"}`, children: category }, category))) }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: 0.4 }, className: "mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3", children: filteredProjects.map((project) => (_jsxs("div", { className: "group overflow-hidden rounded-lg bg-secondary/50", children: [_jsx("img", { src: project.thumbnail, alt: project.name, className: "h-48 w-full object-cover" }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "font-heading text-xl font-bold", children: project.name }), _jsx("p", { className: "mt-2 text-muted-foreground", children: project.summary }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: project.technologies.map((tech) => (_jsx("span", { className: "rounded-full bg-primary/10 px-2 py-1 text-xs text-primary", children: tech }, tech))) }), _jsx("div", { className: "mt-6", children: _jsx(Link, { to: `/projects/${project.slug}`, className: "font-semibold text-primary hover:underline", children: "View Details" }) })] })] }, project.slug))) })] }) })] }));
};
export default Projects;
