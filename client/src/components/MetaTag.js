import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Helmet } from "react-helmet-async";
export function MetaTag({ title, description, keywords, image, type = "website", noindex = false, }) {
    return (_jsxs(Helmet, { children: [_jsx("title", { children: title }), _jsx("meta", { name: "description", content: description }), keywords ? _jsx("meta", { name: "keywords", content: keywords }) : null, _jsx("meta", { property: "og:title", content: title }), _jsx("meta", { property: "og:description", content: description }), _jsx("meta", { property: "og:type", content: type }), image ? _jsx("meta", { property: "og:image", content: image }) : null, _jsx("meta", { name: "twitter:card", content: image ? "summary_large_image" : "summary" }), _jsx("meta", { name: "twitter:title", content: title }), _jsx("meta", { name: "twitter:description", content: description }), image ? _jsx("meta", { name: "twitter:image", content: image }) : null, noindex ? _jsx("meta", { name: "robots", content: "noindex, nofollow" }) : null] }));
}
export default MetaTag;
