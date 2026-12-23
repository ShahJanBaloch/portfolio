import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";
const ProjectDetail = () => {
    const { slug } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await axios.get(`/api/projects/${slug}`);
                setProject(response.data.data);
            }
            catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch project");
            }
            finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [slug]);
    if (loading)
        return _jsx("div", { children: "Loading..." });
    if (error)
        return _jsxs("div", { children: ["Error: ", error] });
    if (!project)
        return _jsx("div", { children: "Project not found" });
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: `${project.name} - Shah Jan`, description: project.summary, keywords: project.technologies.join(", ") }), _jsx("section", { className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 }, children: [_jsx("img", { src: project.thumbnail, alt: project.name, className: "h-96 w-full rounded-lg object-cover" }), _jsx("h1", { className: "mt-8 font-heading text-4xl font-bold md:text-5xl", children: project.name }), _jsxs("div", { className: "mt-4 flex flex-wrap gap-4", children: [project.githubUrl && (_jsxs("a", { href: project.githubUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground", children: [_jsx(FiGithub, {}), " GitHub"] })), project.liveUrl && (_jsxs("a", { href: project.liveUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground", children: [_jsx(FiExternalLink, {}), " Live Demo"] }))] })] }), _jsxs("div", { className: "mt-12 grid gap-12 md:grid-cols-3", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.5, delay: 0.2 }, className: "md:col-span-2", children: [_jsx("h2", { className: "font-heading text-2xl font-bold", children: "About the Project" }), _jsxs("div", { className: "mt-4 space-y-4 text-muted-foreground", children: [_jsxs("p", { children: [_jsx("strong", { children: "Problem:" }), " ", project.problem] }), _jsxs("p", { children: [_jsx("strong", { children: "Solution:" }), " ", project.solution] })] }), _jsx("h3", { className: "mt-8 font-heading text-xl font-bold", children: "Features" }), _jsx("ul", { className: "mt-4 list-inside list-disc space-y-2 text-muted-foreground", children: project.features.map((feature, index) => (_jsx("li", { children: feature }, index))) })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.5, delay: 0.4 }, children: [_jsx("h2", { className: "font-heading text-2xl font-bold", children: "Technology Stack" }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: project.technologies.map((tech) => (_jsx("span", { className: "rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground", children: tech }, tech))) })] })] }), _jsx("div", { className: "mt-12 text-center", children: _jsx(Link, { to: "/projects", className: "font-semibold text-primary hover:underline", children: "\u2190 Back to Projects" }) })] }) })] }));
};
export default ProjectDetail;
