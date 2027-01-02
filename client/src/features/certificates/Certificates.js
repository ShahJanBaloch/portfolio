import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Award, Calendar, ExternalLink, FileText } from "lucide-react";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { LoadingState, ErrorState, EmptyState } from "../../components/ui/States";
import { useCertificates } from "../../hooks/useCertificates";
function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
        return value;
    return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
    });
}
export function Certificates() {
    const { certificates, loading, error, reload } = useCertificates();
    return (_jsxs(_Fragment, { children: [_jsx(MetaTag, { title: "Certificates | Shah Jan", description: "Certificates and training programs completed by Shah Jan.", keywords: "certificates, awards, recognition, professional, development" }), _jsxs(Section, { id: "certificates", className: "pt-4 sm:pt-8", children: [_jsx(SectionHeading, { eyebrow: "Recognition", title: "Certificates & training.", description: "Formal programs and credentials, added as they are completed." }), loading ? (_jsx(LoadingState, { label: "Loading certificates\u2026" })) : error ? (_jsx(ErrorState, { title: "Certificates unavailable", description: error, onRetry: reload })) : certificates.length === 0 ? (_jsx(EmptyState, { icon: Award, title: "No certificates published yet", description: "Certificates are added through the admin dashboard and appear here once published. In the meantime, the projects page is the strongest signal of the work." })) : (_jsx("div", { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: certificates.map((certificate) => (_jsxs("article", { className: "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-cyan-500/40", children: [_jsx("div", { className: "aspect-[16/9] overflow-hidden bg-secondary", children: certificate.imageUrl ? (_jsx("img", { src: certificate.imageUrl, alt: certificate.title, loading: "lazy", decoding: "async", className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" })) : (_jsx("div", { "aria-hidden": "true", className: "flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/10 to-violet-500/10", children: _jsx(FileText, { className: "h-10 w-10 text-muted-foreground" }) })) }), _jsxs("div", { className: "flex flex-1 flex-col p-5", children: [_jsx("h3", { className: "text-base font-semibold tracking-tight text-foreground", children: certificate.title }), _jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: ["Issued by ", certificate.issuer] }), _jsxs("div", { className: "mt-2 flex items-center gap-1.5 text-xs text-muted-foreground", children: [_jsx(Calendar, { className: "h-3.5 w-3.5", "aria-hidden": "true" }), _jsx("span", { children: formatDate(certificate.issueDate) })] }), certificate.description ? (_jsx("p", { className: "mt-3 text-sm leading-relaxed text-muted-foreground", children: certificate.description })) : null, certificate.verificationUrl ? (_jsxs("a", { href: certificate.verificationUrl, target: "_blank", rel: "noopener noreferrer", className: "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground", children: ["Verify certificate", _jsx(ExternalLink, { className: "h-4 w-4", "aria-hidden": "true" })] })) : null] })] }, certificate._id))) }))] })] }));
}
export default Certificates;
