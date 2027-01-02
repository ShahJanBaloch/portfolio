import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
export function Section({ id, className, children, labelledBy, }) {
    return (_jsx("section", { id: id, "aria-labelledby": labelledBy, className: cn("scroll-mt-24 py-16 sm:py-24", className), children: _jsx("div", { className: "mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10", children: children }) }));
}
export function SectionHeading({ eyebrow, title, description, align = "left", children, titleId, }) {
    return (_jsxs(motion.div, { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }, className: cn("mb-10 sm:mb-14", align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"), children: [_jsxs("p", { className: "flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400", children: [_jsx("span", { "aria-hidden": "true", className: "h-px w-6 bg-current opacity-60" }), eyebrow] }), _jsx("h2", { id: titleId, className: "mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl", children: title }), description ? (_jsx("div", { className: "mt-4 text-base leading-relaxed text-muted-foreground", children: description })) : null, children] }));
}
