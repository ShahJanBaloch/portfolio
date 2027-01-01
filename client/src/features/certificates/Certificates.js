import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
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
    if (loading)
        return (_jsx("section", { id: "certificates", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "Certificates & Awards" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "A collection of my certifications and professional recognitions." })] }), _jsx("div", { className: "mt-12 flex items-center justify-center py-12", children: _jsxs("div", { className: "flex items-center gap-3 text-muted-foreground", children: [_jsx("div", { className: "h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary" }), _jsx("span", { children: "Loading certificates..." })] }) })] }) }));
    if (error)
        return (_jsx("section", { id: "certificates", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsx("div", { className: "text-center", children: _jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "Certificates & Awards" }) }), _jsx("div", { className: "mt-12 mx-auto max-w-md rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-center", children: _jsx("p", { className: "text-sm text-destructive", children: error }) })] }) }));
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Certificates - Shah Jan", description: "A collection of Shah Jan's certifications and professional recognitions.", keywords: "certificates, awards, recognition, professional, development" }), _jsx("section", { id: "certificates", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 }, className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "Certificates & Awards" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "A collection of my certifications and professional recognitions." })] }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: 0.2 }, className: "mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3", children: certificates.length > 0 ? (certificates.map((cert) => (_jsxs("div", { className: "group overflow-hidden rounded-lg bg-secondary/50", children: [_jsx("img", { src: cert.imageUrl, alt: cert.title, className: "h-48 w-full object-cover" }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "font-heading text-xl font-bold", children: cert.title }), _jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: ["Issued by ", cert.issuer, " on", " ", new Date(cert.issueDate).toLocaleDateString()] }), cert.verificationUrl && (_jsx("a", { href: cert.verificationUrl, target: "_blank", rel: "noopener noreferrer", className: "mt-4 inline-block font-semibold text-primary hover:underline", children: "Verify Certificate" }))] })] }, cert._id)))) : (_jsx("div", { className: "col-span-full text-center text-muted-foreground", children: _jsx("p", { children: "No certificates to display at the moment. Please check back later." }) })) })] }) })] }));
};
export default Certificates;
