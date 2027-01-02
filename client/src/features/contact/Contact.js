import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, Send } from "lucide-react";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { Button } from "../../components/ui/Button";
import { socialLinks } from "../../lib/socials";
import { siteConfig } from "../../lib/site-config";
import { submitContactMessage } from "../../lib/api";
const contactSchema = z.object({
    name: z.string().min(2, "Please enter your name."),
    email: z.string().email("Please enter a valid email address."),
    subject: z.string().min(3, "Please add a short subject."),
    message: z.string().min(10, "Please add at least 10 characters."),
    honeypot: z.string().optional(),
});
export function Contact() {
    const [status, setStatus] = useState({ loading: false, error: null, success: false });
    const { register, handleSubmit, formState: { errors }, reset, } = useForm({
        resolver: zodResolver(contactSchema),
        mode: "onBlur",
    });
    const onSubmit = async (data) => {
        if (data.honeypot)
            return;
        setStatus({ loading: true, error: null, success: false });
        try {
            await submitContactMessage({
                name: data.name,
                email: data.email,
                subject: data.subject,
                message: data.message,
            });
            setStatus({ loading: false, error: null, success: true });
            reset();
        }
        catch (err) {
            setStatus({
                loading: false,
                error: err instanceof Error ? err.message : "Could not send the message.",
                success: false,
            });
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Contact | Shah Jan \u2014 Full-Stack, Mobile & AI Engineer", description: "Get in touch with Shah Jan for collaboration, project discussions or technical inquiries.", keywords: "contact, get in touch, project, hire, collaboration" }), _jsxs(Section, { id: "contact", className: "pt-4 sm:pt-8", children: [_jsx(SectionHeading, { eyebrow: "Contact", title: "Let's build something.", description: "Tell me about the problem, the product or the collaboration. I reply to everything I read." }), _jsxs("div", { className: "grid gap-8 lg:grid-cols-[0.9fr_1.1fr]", children: [_jsxs("div", { className: "space-y-5", children: [_jsxs("div", { className: "rounded-2xl border border-border bg-card p-6", children: [_jsx("p", { className: "text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground", children: "Availability" }), _jsxs("div", { className: "mt-3 flex items-center gap-2", children: [_jsxs("span", { className: "relative flex h-2 w-2", role: "status", "aria-label": "Available", children: [_jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-60" }), _jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-cyan-500" })] }), _jsx("span", { className: "text-sm font-medium text-foreground", children: siteConfig.availability })] }), _jsxs("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: [siteConfig.location, " \u00B7 ", siteConfig.role] })] }), _jsxs("div", { className: "rounded-2xl border border-border bg-card p-6", children: [_jsx("p", { className: "text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground", children: "Where to find me" }), _jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: socialLinks.map(({ label, href, icon: Icon }) => (_jsxs("a", { href: href, target: "_blank", rel: "noopener noreferrer", className: "inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary", children: [_jsx(Icon, { className: "h-4 w-4", "aria-hidden": "true" }), label] }, label))) })] }), _jsxs("div", { className: "rounded-2xl border border-border bg-secondary/40 p-6", children: [_jsx("p", { className: "text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground", children: "Good fit for" }), _jsxs("ul", { className: "mt-3 space-y-2 text-sm text-muted-foreground", children: [_jsx("li", { children: "Full-stack web applications and product platforms" }), _jsx("li", { children: "Mobile apps with Flutter and Dart" }), _jsx("li", { children: "Applied AI, computer vision and LLM integrations" })] })] })] }), _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "rounded-2xl border border-border bg-card p-5 sm:p-7", noValidate: true, children: [_jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("div", { children: [_jsx("label", { htmlFor: "name", className: "text-sm font-medium text-foreground", children: "Name" }), _jsx("input", { id: "name", type: "text", autoComplete: "name", placeholder: "Your name", "aria-invalid": Boolean(errors.name), "aria-describedby": errors.name ? "name-error" : undefined, className: "mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none", ...register("name") }), errors.name ? (_jsx("p", { id: "name-error", className: "mt-1.5 text-xs text-destructive", children: errors.name.message })) : null] }), _jsxs("div", { children: [_jsx("label", { htmlFor: "email", className: "text-sm font-medium text-foreground", children: "Email" }), _jsx("input", { id: "email", type: "email", autoComplete: "email", placeholder: "you@example.com", "aria-invalid": Boolean(errors.email), "aria-describedby": errors.email ? "email-error" : undefined, className: "mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none", ...register("email") }), errors.email ? (_jsx("p", { id: "email-error", className: "mt-1.5 text-xs text-destructive", children: errors.email.message })) : null] })] }), _jsxs("div", { className: "mt-4", children: [_jsx("label", { htmlFor: "subject", className: "text-sm font-medium text-foreground", children: "Subject" }), _jsx("input", { id: "subject", type: "text", placeholder: "What is this about?", "aria-invalid": Boolean(errors.subject), "aria-describedby": errors.subject ? "subject-error" : undefined, className: "mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none", ...register("subject") }), errors.subject ? (_jsx("p", { id: "subject-error", className: "mt-1.5 text-xs text-destructive", children: errors.subject.message })) : null] }), _jsxs("div", { className: "mt-4", children: [_jsx("label", { htmlFor: "message", className: "text-sm font-medium text-foreground", children: "Message" }), _jsx("textarea", { id: "message", rows: 5, placeholder: "Tell me about the project, timeline or what you need.", "aria-invalid": Boolean(errors.message), "aria-describedby": errors.message ? "message-error" : undefined, className: "mt-2 w-full resize-none rounded-lg border border-border bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none", ...register("message") }), errors.message ? (_jsx("p", { id: "message-error", className: "mt-1.5 text-xs text-destructive", children: errors.message.message })) : null] }), _jsx("input", { type: "text", "aria-hidden": "true", tabIndex: -1, autoComplete: "off", className: "hidden", ...register("honeypot") }), _jsx(Button, { type: "submit", size: "lg", className: "mt-5 w-full", disabled: status.loading, children: status.loading ? "Sending…" : (_jsxs(_Fragment, { children: ["Send message", _jsx(Send, { className: "h-4 w-4", "aria-hidden": "true" })] })) }), status.success ? (_jsxs("div", { className: "mt-4 flex items-start gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-foreground", children: [_jsx(CheckCircle2, { className: "mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400", "aria-hidden": "true" }), _jsx("p", { children: "Message sent successfully. Thank you for reaching out \u2014 I'll get back to you as soon as I can." })] })) : null, status.error ? (_jsx("div", { role: "alert", className: "mt-4 rounded-lg border border-destructive/25 bg-destructive/5 p-4 text-sm text-destructive", children: status.error })) : null, _jsxs("p", { className: "mt-4 text-center text-xs text-muted-foreground", children: ["Prefer messaging? Use", " ", _jsx("a", { href: siteConfig.whatsapp, target: "_blank", rel: "noopener noreferrer", className: "font-medium text-foreground hover:opacity-70", children: "WhatsApp" }), "."] })] })] })] })] }));
}
export default Contact;
