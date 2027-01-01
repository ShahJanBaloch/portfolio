import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { useState } from "react";
import { FiGithub } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";
const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    subject: z.string().min(5, "Subject must be at least 5 characters"),
    message: z.string().min(10, "Message must be at least 10 characters"),
    honeypot: z.string().optional(),
});
const Contact = () => {
    const [formState, setFormState] = useState({
        loading: false,
        error: null,
        success: false,
    });
    const { register, handleSubmit, formState: { errors }, reset, } = useForm({
        resolver: zodResolver(contactSchema),
    });
    const onSubmit = async (data) => {
        if (data.honeypot)
            return;
        setFormState({ loading: true, error: null, success: false });
        try {
            await axios.post("/api/contact", data);
            setFormState({ loading: false, error: null, success: true });
            reset();
        }
        catch (err) {
            setFormState({
                loading: false,
                error: "Failed to send message. Please try again later.",
                success: false,
            });
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Contact | Shah Jan \u2014 Full-Stack, Mobile & AI Engineer", description: "Get in touch with Shah Jan for collaboration, project discussions, or technical inquiries. I'm open to discussing full-stack, mobile, and AI engineering opportunities.", keywords: "contact, get in touch, project, hire, shah jan, collaboration, full-stack engineer" }), _jsx("section", { id: "contact", className: "py-24", children: _jsxs("div", { className: "container mx-auto", children: [_jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 }, className: "text-center", children: [_jsx("h2", { className: "font-heading text-3xl font-bold md:text-4xl", children: "Get In Touch" }), _jsx("p", { className: "mx-auto mt-4 max-w-3xl text-muted-foreground", children: "I'm open to discussing collaboration opportunities, technical consulting, or interesting project ideas. Whether you're looking for a full-stack engineer, exploring mobile application development, or interested in applied AI integrations, feel free to reach out." })] }), _jsx("div", { className: "mx-auto mt-12 max-w-lg", children: _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-5", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "name", className: "sr-only", children: "Name" }), _jsx("input", { ...register("name"), id: "name", placeholder: "Your name", className: "input-base" }), errors.name && (_jsx("p", { className: "mt-1.5 text-sm text-destructive", children: errors.name.message }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "sr-only", children: "Email" }), _jsx("input", { ...register("email"), id: "email", type: "email", placeholder: "your@email.com", className: "input-base" }), errors.email && (_jsx("p", { className: "mt-1.5 text-sm text-destructive", children: errors.email.message }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "subject", className: "sr-only", children: "Subject" }), _jsx("input", { ...register("subject"), id: "subject", placeholder: "What's this about?", className: "input-base" }), errors.subject && (_jsx("p", { className: "mt-1.5 text-sm text-destructive", children: errors.subject.message }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "message", className: "sr-only", children: "Message" }), _jsx("textarea", { ...register("message"), id: "message", rows: 5, placeholder: "Your message...", className: "input-base resize-none" }), errors.message && (_jsx("p", { className: "mt-1.5 text-sm text-destructive", children: errors.message.message }))] }), _jsx("input", { type: "text", ...register("honeypot"), className: "hidden", tabIndex: -1, autoComplete: "off" }), _jsx("button", { type: "submit", disabled: formState.loading, className: "w-full rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50", children: formState.loading ? "Sending..." : "Send Message" }), formState.success && (_jsx("div", { className: "rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-center", children: _jsx("p", { className: "text-sm text-green-500", children: "Message sent successfully! I'll get back to you soon." }) })), formState.error && (_jsx("div", { className: "rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-center", children: _jsx("p", { className: "text-sm text-destructive", children: formState.error }) }))] }) }), _jsx("div", { className: "mx-auto mt-16 flex justify-center", children: _jsxs("a", { href: "https://github.com/shah-jan", target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-2 text-muted-foreground hover:text-foreground", children: [_jsx(FiGithub, { className: "h-5 w-5" }), _jsx("span", { children: "Find me on GitHub" })] }) })] }) })] }));
};
export default Contact;
