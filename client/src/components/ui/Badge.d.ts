import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
export declare function TechBadge({ children, className, }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function StatusDot({ className, }: {
    className?: string;
}): import("react").JSX.Element;
export declare function IconBadge({ icon: Icon, className, }: {
    icon: LucideIcon;
    className?: string;
}): import("react").JSX.Element;
