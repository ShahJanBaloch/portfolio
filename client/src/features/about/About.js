import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import MetaTag from "../../components/MetaTag";
const timelineVariants = {
    hidden: { opacity: 0, x: -20 },
    show: (i) => ({
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            delay: i * 0.15,
            ease: "easeOut",
        },
    }),
};
const About = () => {
    const timelineItems = [
        {
            year: "2021 - Started University",
            description: "Began my Computer Science degree at the University of Turbat.",
        },
        {
            year: "2022 - Explored Web Development",
            description: "Dived into HTML, CSS, and JavaScript, building my first websites.",
        },
        {
            year: "2023 - Mastered React & Node.js",
            description: "Focused on full-stack development with the MERN stack.",
        },
        {
            year: "2024 - Entered Mobile & AI",
            description: "Started building mobile apps with Flutter and exploring AI integration.",
        },
    ];
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "About | Shah Jan \u2014 Full-Stack, Mobile & AI Engineer", description: "Shah Jan \u2014 Full-Stack, Mobile & AI Engineer. BS Computer Science, University of Turbat. Technical interests include React, TypeScript, Node.js, Flutter, and applied AI.", keywords: "about, background, education, journey, shah jan, full-stack, mobile engineer, AI engineer" }), _jsx("section", { id: "about", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5 }, className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "About Me" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "A brief introduction to my background and professional interests." })] }), _jsxs("div", { className: "mt-12 grid items-center gap-12 md:grid-cols-2", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, delay: 0.15 }, children: [_jsx("h3", { className: "font-heading text-2xl font-bold", children: "Who is Shah Jan?" }), _jsx("p", { className: "mt-4 text-muted-foreground", children: "I'm Shah Jan, a Full-Stack, Mobile & AI Engineer based in Turbat, Balochistan, Pakistan, and a BS Computer Science student at the University of Turbat. I design and implement end-to-end software solutions \u2014 from React and TypeScript frontends to Node.js and Python backends, from Flutter mobile experiences to applied AI systems with LLMs, RAG pipelines, and vector embeddings. I focus on building production-ready applications that solve real problems with clear architecture and maintainable code." }), _jsxs("div", { className: "mt-6 space-y-4", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.4, delay: 0.3 }, className: "flex items-center", children: [_jsx("span", { className: "w-24 font-semibold", children: "Education:" }), _jsx("span", { children: "BS in Computer Science" })] }), _jsxs(motion.div, { initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.4, delay: 0.45 }, className: "flex items-center", children: [_jsx("span", { className: "w-24 font-semibold", children: "University:" }), _jsx("span", { children: "University of Turbat" })] }), _jsxs(motion.div, { initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.4, delay: 0.6 }, className: "flex items-center", children: [_jsx("span", { className: "w-24 font-semibold", children: "Location:" }), _jsx("span", { children: "Turbat, Pakistan" })] })] })] }), _jsxs(motion.div, { initial: { opacity: 0, x: 20 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, delay: 0.3 }, children: [_jsx("h3", { className: "font-heading text-2xl font-bold", children: "Development Journey" }), _jsxs("div", { className: "relative mt-6", children: [_jsx(motion.div, { initial: { scaleY: 0, opacity: 0 }, whileInView: { scaleY: 1, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.6, delay: 0.5, ease: "easeOut" }, style: { originY: 0 }, className: "absolute left-4 top-0 h-full w-0.5 bg-border" }), _jsx("div", { className: "space-y-8", children: timelineItems.map((item, i) => (_jsxs(motion.div, { custom: i, variants: timelineVariants, initial: "hidden", whileInView: "show", viewport: { once: true }, className: "relative", children: [_jsx(motion.div, { initial: { scale: 0, opacity: 0 }, whileInView: { scale: 1, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.3, delay: 0.5 + i * 0.15 }, className: "absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" }), _jsxs("div", { className: "ml-12", children: [_jsx("h4", { className: "font-bold", children: item.year }), _jsx("p", { className: "text-sm text-muted-foreground", children: item.description })] })] }, item.year))) })] })] })] })] }) })] }));
};
export default About;
