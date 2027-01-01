import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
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
const Certificates = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchCertificates = async () => {
            try {
                const response = await axios.get("/api/certificates");
                setCertificates(response.data.data);
            }
            catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch certificates");
            }
            finally {
                setLoading(false);
            }
        };
        fetchCertificates();
    }, []);
    if (loading) {
        return (_jsx("section", { id: "certificates", className: "py-16 sm:py-20", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-10", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-primary", children: "Recognitions" }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: "Certificates & Awards" }), _jsx("p", { className: "mt-3 text-base text-muted-foreground max-w-2xl mx-auto", children: "A collection of my certifications and professional recognitions." })] }), _jsx("div", { className: "flex items-center justify-center py-12", children: _jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [_jsx("div", { className: "h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" }), _jsx("span", { className: "text-sm", children: "Loading certificates\u2026" })] }) })] }) }));
    }
    if (error) {
        return (_jsx("section", { id: "certificates", className: "py-16 sm:py-20", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-10", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-primary", children: "Recognitions" }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: "Certificates & Awards" })] }), _jsx("div", { className: "mx-auto max-w-md rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-center", children: _jsx("p", { className: "text-sm text-destructive", children: error }) })] }) }));
    }
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Certificates - Shah Jan", description: "A collection of Shah Jan's certifications and professional recognitions.", keywords: "certificates, awards, recognition, professional, development" }), _jsx("section", { id: "certificates", className: "py-16 sm:py-20", children: _jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-100px" }, transition: { duration: 0.5, ease: "easeOut" }, className: "mb-10 text-center", children: [_jsx("p", { className: "mb-2 text-xs font-medium uppercase tracking-widest text-primary", children: "Recognitions" }), _jsx("h2", { className: "text-2xl font-bold tracking-tight text-foreground sm:text-3xl", children: "Certificates & Awards" }), _jsx("p", { className: "mt-3 text-base text-muted-foreground max-w-2xl mx-auto", children: "A collection of my certifications and professional recognitions." })] }), _jsx(motion.div, { variants: staggerContainer, initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-50px" }, className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: certificates.length > 0 ? (certificates.map((cert) => (_jsxs(motion.article, { variants: itemFadeIn, whileHover: { y: -3 }, className: "group overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-300 hover:border-primary/30 hover-lift", children: [_jsx("div", { className: "aspect-video w-full overflow-hidden", children: _jsx("img", { src: cert.imageUrl, alt: cert.title, className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" }) }), _jsxs("div", { className: "p-5", children: [_jsx("h3", { className: "text-base font-semibold text-foreground", children: cert.title }), _jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: ["Issued by ", cert.issuer, " on", " ", new Date(cert.issueDate).toLocaleDateString()] }), cert.verificationUrl && (_jsx("a", { href: cert.verificationUrl, target: "_blank", rel: "noopener noreferrer", className: "mt-3 inline-block text-sm font-medium text-primary hover:underline", children: "Verify Certificate" }))] })] }, cert._id)))) : (_jsx("div", { className: "col-span-full text-center py-12 text-muted-foreground", children: _jsx("p", { className: "text-sm", children: "No certificates to display at the moment. Please check back later." }) })) })] }) })] }));
};
export default Certificates;
