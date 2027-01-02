type MetaTagProps = {
    title: string;
    description: string;
    keywords?: string;
    image?: string;
    type?: "website" | "article";
    noindex?: boolean;
};
export declare function MetaTag({ title, description, keywords, image, type, noindex, }: MetaTagProps): import("react").JSX.Element;
export default MetaTag;
