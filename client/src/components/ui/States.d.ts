import type { ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
export declare function LoadingState({ label, className, }: {
    label?: string;
    className?: string;
}): import("react").JSX.Element;
export declare function ErrorState({ title, description, onRetry, className, }: {
    title?: string;
    description?: string;
    onRetry?: () => void;
    className?: string;
}): import("react").JSX.Element;
export declare function EmptyState({ icon: Icon, title, description, children, className, }: {
    icon: LucideIcon;
    title: string;
    description: string;
    children?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
