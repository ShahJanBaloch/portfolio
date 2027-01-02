import { jsx as _jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
export const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};
export const fadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.45, ease: "easeOut" } },
};
export const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
export function Reveal({ children, className, delay = 0, }) {
    return (_jsx(motion.div, { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" }, variants: fadeUp, transition: { delay }, className: className, children: children }));
}
